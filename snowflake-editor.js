(() => {
    'use strict';

    const { text } = Workshop;
    const form = document.getElementById('snowflake-controls');
    const translatePatterns = SnowflakePatterns.populate(form);
    const fields = new Map([...form.querySelectorAll('select, input[type="range"]')].map(control => [control.name, control]));
    const ranges = [...fields.values()].filter(control => control.type === 'range');
    const outputs = new Map([...form.querySelectorAll('output')].map(output => [output.htmlFor[0], output]));
    const defaults = Object.fromEntries([...fields].map(([name, control]) => [
        name, control.type === 'range'
            ? Number(control.defaultValue)
            : ([...control.options].find(option => option.defaultSelected) ?? control.options[0]).value
    ]));
    const presets = {
        classic: defaults,
        fern: { ...defaults, layout: 'curves', branches: 4, length: 19, angle: 62, tips: 'plain', center: 'star', thickness: 3, hue: 154 },
        crystal: { ...defaults, layout: 'crystals', branches: 1, length: 20, angle: 68, tips: 'diamond', center: 'polygon', ends: 'square', thickness: 3, hue: 220 },
        needle: { ...defaults, arms: '8', layout: 'barbs', branches: 1, length: 13, angle: 72, tips: 'plain', center: 'ring', thickness: 3, saturation: 20, finish: 'solid' },
        aurora: { ...defaults, arms: '5', layout: 'barbs', branches: 3, angle: 55, tips: 'bead', center: 'ring', thickness: 3, hue: 283, saturation: 92, lightness: 74, finish: 'iridescent' },
        lace: {
            ...defaults, branches: 1, length: 11, thickness: 1.75, hue: 204, centerPattern: 'center-petals-8', centerSize: 9,
            stemPattern: 'stem-rails-1', stemWidth: 2, middlePattern: 'section-leaf-2', middleScale: 70,
            linkPattern: 'links-scallop-2', linkPosition: 26, tipPattern: 'tip-diamond-2'
        },
        web: {
            ...defaults, arms: '8', branches: 0, thickness: 1.5, hue: 223, centerPattern: 'center-polygon-12', centerSize: 12,
            outerPattern: 'section-bead-1', outerScale: 80, linkPattern: 'links-diamond-2', linkPosition: 26, linkBands: 2,
            tipPattern: 'tip-arrow-2'
        }
    };
    const palette = {
        iceBlue: { hue: defaults.hue, saturation: defaults.saturation, lightness: defaults.lightness },
        mint: { hue: 158, saturation: 82, lightness: 76 },
        lilac: { hue: 275, saturation: 87, lightness: 83 },
        pink: { hue: 334, saturation: 92, lightness: 83 },
        gold: { hue: 43, saturation: 92, lightness: 77 },
        snowWhite: { hue: 207, saturation: 15, lightness: 96 }
    };
    const dependentFields = {
        branches: ['layout', 'length', 'angle'],
        centerPattern: ['centerSize', 'centerRotation'],
        stemPattern: ['stemWidth', 'stemCore'],
        innerPattern: ['innerScale'],
        middlePattern: ['middleScale'],
        outerPattern: ['outerScale'],
        linkPattern: ['linkPosition', 'linkBands'],
        tipPattern: ['tipScale']
    };

    const storageKey = 'solsRollingCalculator:snowflakeDesign:v1';
    const undo = document.getElementById('snowflake-undo');
    const reset = document.getElementById('snowflake-reset');
    const status = document.getElementById('snowflake-status');
    const downloadDialog = document.getElementById('snowflake-download');
    const viewBox = '-50 -50 100 100';
    const gradientCoordinates = { x1: -36, y1: -44, x2: 36, y2: 44 };
    const previews = [document.getElementById('snowflake-preview'), document.getElementById('snowflake-menu-preview')];
    const history = [];
    let design;
    let committedDesign;
    let notice = '';
    let numberFormat;

    function svgElement(tag, attributes) {
        const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
        for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
        return element;
    }

    const definitions = svgElement('svg', { class: 'snowflake-definitions', width: 0, height: 0, 'aria-hidden': 'true' });
    const defs = svgElement('defs', {});
    const ink = svgElement('linearGradient', { id: 'snowflake-ink', gradientUnits: 'userSpaceOnUse', ...gradientCoordinates });
    const stops = [0, 0.5, 1].map(offset => svgElement('stop', { offset }));
    ink.append(...stops);
    const shape = svgElement('symbol', { id: 'snowflake-shape', viewBox });
    const outline = svgElement('path', { fill: 'none', stroke: 'url(#snowflake-ink)' });
    shape.append(outline);
    defs.append(ink, shape);
    definitions.append(defs);
    document.body.append(definitions);

    for (const preview of previews) {
        const flake = svgElement('svg', { viewBox, 'aria-hidden': 'true', focusable: 'false' });
        flake.append(svgElement('use', { href: `#${shape.id}`, x: -50, y: -50, width: 100, height: 100 }));
        preview.append(flake);
    }

    function snowflakeColors({ hue, saturation, lightness, finish }) {
        const tint = (hueShift, lightnessShift) =>
            `hsl(${hue + hueShift} ${saturation}% ${Math.min(100, Math.max(0, lightness + lightnessShift))}%)`;
        const base = tint(0, 0);
        return {
            solid: [base, base, base],
            frosted: [tint(-8, 11), base, tint(9, -7)],
            iridescent: [tint(-55, 8), base, tint(62, 4)]
        }[finish];
    }

    function lineJoin(ends) {
        return ends === 'square' ? 'bevel' : 'round';
    }

    function linePreview({ d, viewBox, width, color = 'currentColor', ends = 'round' }) {
        const svg = svgElement('svg', { viewBox, 'aria-hidden': 'true', focusable: 'false' });
        svg.append(svgElement('path', {
            d, fill: 'none', stroke: color, 'stroke-width': width,
            'stroke-linecap': ends, 'stroke-linejoin': lineJoin(ends)
        }));
        return svg;
    }

    function colorChip(color) {
        const chip = document.createElement('span');
        chip.className = 'color-chip';
        chip.style.setProperty('--chip', color);
        chip.setAttribute('aria-hidden', 'true');
        return chip;
    }

    function choicePreview(select, option) {
        if (select.name === 'finish') {
            const colors = snowflakeColors({ ...defaults, finish: option.value });
            return colorChip(`linear-gradient(135deg, ${colors.join(', ')})`);
        }
        const pattern = SnowflakePatterns.preview(select.name, option.value);
        return pattern ? linePreview(pattern) : null;
    }

    const dropdowns = SnowflakeDropdowns.bind([...fields.values()].filter(control => control.tagName === 'SELECT'), choicePreview, text);

    const presetsRow = document.getElementById('snowflake-presets');
    const presetButtons = new Map();
    for (const [name, preset] of Object.entries(presets)) {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.preset = name;
        const label = document.createElement('span');
        label.dataset.i18n = name;
        label.textContent = text(name);
        const icon = linePreview({
            d: SnowflakePatterns.draw(preset), viewBox, width: Math.max(preset.thickness, 2),
            color: snowflakeColors(preset)[1], ends: preset.ends
        });
        button.append(icon, label);
        button.addEventListener('click', () => { applyDesign(preset); commitDesign(); });
        presetButtons.set(name, button);
        presetsRow.append(button);
    }

    const swatches = document.getElementById('snowflake-colors');
    const colorButtons = new Map();
    for (const [name, color] of Object.entries(palette)) {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.color = name;
        button.dataset.i18nLabel = name;
        button.append(colorChip(snowflakeColors({ ...color, finish: 'solid' })[1]));
        button.addEventListener('click', () => { applyDesign({ ...design, ...color }); commitDesign(); });
        colorButtons.set(name, button);
        swatches.append(button);
    }

    function setNotice(message = '') {
        notice = message;
        status.textContent = notice ? text(notice) : '';
    }

    function syncRanges() {
        for (const slider of ranges) {
            const min = Number(slider.min);
            const max = Number(slider.max);
            const value = slider.valueAsNumber;
            slider.style.setProperty('--range-progress', `${100 * (value - min) / (max - min)}%`);
            outputs.get(slider.id).value = numberFormat.format(value) + (slider.dataset.unit ?? '');
        }
    }

    function sameDesign(first, second) {
        return Object.keys(defaults).every(name => first[name] === second[name]);
    }

    function refreshDesign() {
        const next = Object.fromEntries([...fields].map(([name, control]) => [
            name, control.type === 'range' ? control.valueAsNumber : control.value
        ]));
        if (design && sameDesign(design, next)) return;
        design = next;

        outline.setAttribute('d', SnowflakePatterns.draw(design));
        outline.setAttribute('stroke-width', design.thickness);
        outline.setAttribute('stroke-linecap', design.ends);
        outline.setAttribute('stroke-linejoin', lineJoin(design.ends));
        const colors = snowflakeColors(design);
        stops.forEach((stop, index) => stop.setAttribute('stop-color', colors[index]));
        for (const preview of previews) preview.style.setProperty('--flake-glow', colors[1]);

        for (const [name, dependents] of Object.entries(dependentFields)) {
            for (const dependent of dependents) fields.get(dependent).disabled = !design[name];
        }
        fields.get('center').disabled = Boolean(design.centerPattern);
        fields.get('tips').disabled = Boolean(design.tipPattern);
        for (const [name, button] of presetButtons) button.setAttribute('aria-pressed', sameDesign(design, presets[name]));
        for (const [name, button] of colorButtons) {
            const matches = Object.entries(palette[name]).every(([field, value]) => design[field] === value);
            button.setAttribute('aria-pressed', matches);
        }

        reset.disabled = sameDesign(design, defaults);
        dropdowns.refresh();
        syncRanges();
    }

    function applyDesign(values) {
        for (const [name, control] of fields) {
            const value = values?.[name];
            if (control.type === 'range') {
                control.valueAsNumber = Number.isFinite(value) ? value : defaults[name];
            } else {
                control.value = [...control.options].some(option => option.value === value) ? value : defaults[name];
            }
        }
        refreshDesign();
    }

    function saveDesign() {
        committedDesign = design;
        undo.disabled = !history.length;
        try {
            localStorage.setItem(storageKey, JSON.stringify(design));
            setNotice();
        } catch {
            setNotice('storageError');
        }
    }

    function commitDesign() {
        if (sameDesign(design, committedDesign)) return;
        history.push(committedDesign);
        if (history.length > 64) history.shift();
        saveDesign();
    }

    function drawBackground(context) {
        const background = context.createRadialGradient(0, 0, 0, 0, 0, 72);
        background.addColorStop(0, '#345f77');
        background.addColorStop(0.65, '#19394f');
        background.addColorStop(1, '#102638');
        context.fillStyle = background;
        context.fillRect(-50, -50, 100, 100);

        context.lineWidth = 0.2;
        context.strokeStyle = '#beeaff50';
        for (const radius of [39, 44]) {
            context.beginPath();
            context.arc(0, 0, radius, 0, 2 * Math.PI);
            context.stroke();
            context.setLineDash([0.35, 0.55]);
        }
        context.setLineDash([]);
        context.fillStyle = '#d3f2ffae';
        for (const [x, y] of [[-33, -27], [-27, 14], [30, -23], [23, 26], [41, 10]]) {
            context.beginPath();
            context.arc(x, y, 0.25, 0, 2 * Math.PI);
            context.fill();
        }
    }

    function downloadPreview(withBackground) {
        try {
            const canvas = document.createElement('canvas');
            const size = 768;
            canvas.width = canvas.height = size;
            const context = canvas.getContext('2d');
            context.setTransform(size / 100, 0, 0, size / 100, size / 2, size / 2);
            if (withBackground) drawBackground(context);
            context.scale(0.86, 0.86);

            const colors = snowflakeColors(design);
            const gradient = context.createLinearGradient(...Object.values(gradientCoordinates));
            colors.forEach((color, index) => gradient.addColorStop(index / 2, color));
            context.strokeStyle = gradient;
            context.shadowColor = colors[1];
            context.shadowBlur = 16;
            context.lineWidth = design.thickness;
            context.lineCap = design.ends;
            context.lineJoin = lineJoin(design.ends);
            context.stroke(new Path2D(outline.getAttribute('d')));

            const link = document.createElement('a');
            link.download = withBackground ? 'winter-snowflake.png' : 'winter-snowflake-transparent.png';
            link.href = canvas.toDataURL('image/png');
            document.body.append(link);
            link.click();
            link.remove();
            if (downloadDialog.open) downloadDialog.close();
            setNotice();
        } catch {
            if (downloadDialog.open) downloadDialog.close();
            setNotice('downloadError');
        }
    }

    function localize() {
        translatePatterns(text);
        for (const [name, button] of colorButtons) {
            const label = text(name);
            button.setAttribute('aria-label', label);
            button.title = label;
        }
        numberFormat = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 2 });
        dropdowns.refresh();
        syncRanges();
        setNotice(notice);
    }

    let savedDesign;
    try { savedDesign = JSON.parse(localStorage.getItem(storageKey)); } catch {}
    localize();
    applyDesign(savedDesign);
    committedDesign = design;

    form.addEventListener('input', refreshDesign);
    form.addEventListener('change', () => { refreshDesign(); commitDesign(); });
    undo.addEventListener('click', () => {
        if (!history.length) return;
        applyDesign(history.pop());
        saveDesign();
    });
    reset.addEventListener('click', () => { applyDesign(defaults); commitDesign(); });
    document.getElementById('snowflake-save').addEventListener('click', () => {
        if (typeof downloadDialog.showModal === 'function') downloadDialog.showModal();
        else downloadPreview(true);
    });
    for (const button of downloadDialog.querySelectorAll('[data-snowflake-download]')) {
        button.addEventListener('click', () => downloadPreview(button.dataset.snowflakeDownload === 'background'));
    }
    document.addEventListener('workshop:languagechange', localize);
})();
