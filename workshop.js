(() => {
    'use strict';

    const localeIndex = { en: 0, nb: 1, ja: 2 };
    const messages = {
        siteTitle: ['Seasonal Workshop', 'Årstidsverkstedet', '季節のアトリエ'],
        menu: ['Menu', 'Meny', 'メニュー'],
        language: ['Language', 'Språk', '言語'],
        menuHint: ['What would you like to make?', 'Hva vil du lage?', '何を作ってみたい？'],
        pumpkinTitle: ['Pumpkin Carver', 'Gresskarlykt', 'かぼちゃカービング'],
        pumpkinCardHint: ['Carve a glowing pumpkin', 'Skjær ut en lysende lykt', '光るかぼちゃを作ろう'],
        pumpkinHint: ['Draw a shape to carve it out.', 'Tegn en figur for å skjære den ut.', '形を描いてくり抜こう。'],
        pumpkinCanvas: ['Pumpkin carving surface', 'Gresskar til utskjæring', 'かぼちゃを彫るキャンバス'],
        pumpkinKeys: ['Use the arrow keys to move, Space to mark a point, and Enter to carve.', 'Bruk piltastene til å flytte, mellomrom til å markere et punkt og Enter til å skjære.', '矢印キーで移動し、スペースキーで点を置き、Enterキーでくり抜きます。'],
        pumpkinLimit: ['64 cuts reached. Undo or start over.', '64 utskjæringer nådd. Angre eller begynn på nytt.', '彫れるのは64か所までです。元に戻すか、やり直してください。'],
        pumpkinSmall: ['Draw a larger shape.', 'Tegn en større figur.', 'もっと大きな形を描いてください。'],
        pumpkinLoad: ['Unable to load the pumpkin. Please reload.', 'Kunne ikke laste gresskaret. Last siden på nytt.', 'かぼちゃを読み込めません。ページを再読み込みしてください。'],
        undo: ['Undo', 'Angre', '元に戻す'],
        reset: ['Start over', 'Begynn på nytt', 'やり直す'],
        storageError: ['Unable to save on this device.', 'Kunne ikke lagre på denne enheten.', 'この端末に保存できませんでした。'],
        snowflakeTitle: ['Snowflake Maker', 'Lag snøfnugg', '雪の結晶づくり'],
        snowflakeCardHint: ['Design your own snowflake', 'Lag ditt eget snøfnugg', '自分だけの結晶を作ろう'],
        snowflakeHint: ['Pick a shape and color. See your snowflake change as you play.', 'Velg en form og en farge. Se hvordan snøfnugget forandrer seg.', '形と色を選んで、雪の結晶が変わる様子を見てみよう。'],
        savePicture: ['Save picture', 'Lagre bilde', '画像を保存'],
        withBackground: ['With winter background', 'Med vinterbakgrunn', '冬の背景つき'],
        transparent: ['Transparent background', 'Gjennomsiktig bakgrunn', '透明な背景'],
        downloadError: ['Unable to save the picture. Try again.', 'Kunne ikke lagre bildet. Prøv igjen.', '画像を保存できませんでした。もう一度お試しください。'],
        cancel: ['Cancel', 'Avbryt', 'キャンセル'],
        close: ['Close', 'Lukk', '閉じる'],
        searchChoices: ['Search choices', 'Søk i valg', '選択肢を検索'],
        searchPatterns: ['Search patterns…', 'Søk i mønstre …', '模様を検索…'],
        noChoices: ['No choices found.', 'Fant ingen valg.', '見つかりませんでした。'],
        basicChoices: ['Basic choices', 'Enkle valg', '基本の選択肢'],
        pickShape: ['Pick a shape', 'Velg en form', '形を選ぶ'],
        pickColor: ['Pick a color', 'Velg en farge', '色を選ぶ'],
        classic: ['Classic', 'Klassisk', 'クラシック'],
        fern: ['Fern', 'Bregne', 'シダ'],
        crystal: ['Crystal', 'Krystall', 'クリスタル'],
        needle: ['Needle Star', 'Nålestjerne', '針の星'],
        aurora: ['Aurora', 'Nordlys', 'オーロラ'],
        lace: ['Frost Lace', 'Frostblonde', '霜のレース'],
        web: ['Ice Web', 'Isnett', '氷の網'],
        iceBlue: ['Ice blue', 'Isblå', 'アイスブルー'],
        mint: ['Mint green', 'Mintgrønn', 'ミントグリーン'],
        lilac: ['Lilac', 'Lilla', 'ライラック'],
        pink: ['Pink', 'Rosa', 'ピンク'],
        gold: ['Gold', 'Gull', 'ゴールド'],
        snowWhite: ['Snow white', 'Snøhvit', 'スノーホワイト'],
        branches: ['Branches', 'Greiner', '枝の数'],
        thickness: ['Line thickness', 'Linjetykkelse', '線の太さ'],
        moreDetails: ['More details', 'Flere detaljer', 'さらに細かく'],
        shape: ['Shape', 'Form', '形'],
        arms: ['Points', 'Armer', '結晶の先端の数'],
        layout: ['Branch shape', 'Greinform', '枝の形'],
        forks: ['Straight forks', 'Rette gafler', 'まっすぐな枝'],
        curves: ['Curved fans', 'Buede vifter', '曲がった扇形'],
        barbs: ['Zigzags', 'Sikksakk', 'ジグザグ'],
        crystals: ['Crystal loops', 'Krystalløkker', '輪のある結晶'],
        length: ['Branch length', 'Greinlengde', '枝の長さ'],
        angle: ['Branch angle', 'Greinvinkel', '枝の角度'],
        ends: ['Line ends', 'Linjeender', '線の端'],
        round: ['Rounded', 'Runde', '丸い'],
        square: ['Square', 'Firkantede', '四角い'],
        colorEffects: ['Color effects', 'Fargeeffekter', '色の効果'],
        finish: ['Finish', 'Overflate', '仕上げ'],
        flatColor: ['Solid', 'Ensfarget', '単色'],
        frosted: ['Frosted', 'Frostet', '霜の輝き'],
        iridescent: ['Rainbow sheen', 'Regnbueskimmer', '虹色の輝き'],
        hue: ['Hue', 'Fargetone', '色合い'],
        saturation: ['Color strength', 'Fargestyrke', '色の鮮やかさ'],
        lightness: ['Brightness', 'Lysstyrke', '明るさ'],
        center: ['Center', 'Midten', '中心'],
        basicCenter: ['Basic center', 'Enkel midtform', '基本の中心'],
        joined: ['Joined lines', 'Linjer som møtes', 'つながった線'],
        ring: ['Ring', 'Ring', '輪'],
        polygon: ['Polygon', 'Mangekant', '多角形'],
        star: ['Star', 'Stjerne', '星'],
        centerPattern: ['Center pattern', 'Mønster i midten', '中心の模様'],
        useBasicCenter: ['Use basic center', 'Bruk enkel midtform', '基本の中心を使う'],
        centerSize: ['Center size', 'Størrelse i midten', '中心の大きさ'],
        centerRotation: ['Center rotation', 'Rotasjon i midten', '中心の回転'],
        stems: ['Stems', 'Stammer', '軸'],
        stemPattern: ['Stem pattern', 'Stammemønster', '軸の模様'],
        straight: ['Straight', 'Rett', 'まっすぐ'],
        stemCore: ['Stem center line', 'Midtlinje i stammen', '軸の中心線'],
        withSpine: ['With straight line', 'Med rett midtlinje', '中心線あり'],
        patternOnly: ['Pattern only', 'Bare mønster', '模様のみ'],
        stemWidth: ['Stem width', 'Stammebredde', '軸の幅'],
        pointPatterns: ['Point patterns', 'Mønstre på armene', '腕の模様'],
        innerPattern: ['Inner pattern', 'Indre mønster', '内側の模様'],
        innerScale: ['Inner size', 'Indre størrelse', '内側の大きさ'],
        middlePattern: ['Middle pattern', 'Mellommønster', '中ほどの模様'],
        middleScale: ['Middle size', 'Størrelse i midten', '中ほどの大きさ'],
        outerPattern: ['Outer pattern', 'Ytre mønster', '外側の模様'],
        outerScale: ['Outer size', 'Ytre størrelse', '外側の大きさ'],
        none: ['None', 'Ingen', 'なし'],
        connections: ['Connections', 'Forbindelser', 'つなぎ目'],
        linkPattern: ['Link pattern', 'Forbindelsesmønster', 'つなぎ目の模様'],
        linkPosition: ['Link position', 'Plassering av forbindelser', 'つなぎ目の位置'],
        linkBands: ['Link rows', 'Rader med forbindelser', 'つなぎ目の段数'],
        tips: ['Tips', 'Spisser', '先端'],
        basicTips: ['Basic tips', 'Enkle spisser', '基本の先端'],
        plain: ['Plain', 'Enkel', 'シンプル'],
        forked: ['Forked', 'Delt', '二股'],
        diamonds: ['Diamonds', 'Ruter', 'ひし形'],
        beads: ['Beads', 'Perler', 'ビーズ'],
        tipPattern: ['Tip pattern', 'Spissmønster', '先端の模様'],
        useBasicTips: ['Use basic tips', 'Bruk enkle spisser', '基本の先端を使う'],
        tipScale: ['Tip size', 'Størrelse på spissene', '先端の大きさ'],
        rings: ['Rings', 'Ringer', '輪'],
        polygons: ['Polygons', 'Mangekanter', '多角形'],
        stars: ['Stars', 'Stjerner', '星'],
        petals: ['Petals', 'Kronblader', '花びら'],
        gears: ['Gears', 'Tannhjul', '歯車'],
        rails: ['Rails', 'Skinner', 'レール'],
        zigzags: ['Zigzags', 'Sikksakk', 'ジグザグ'],
        waves: ['Waves', 'Bølger', '波'],
        steps: ['Steps', 'Trinn', '階段'],
        beaded: ['Beaded stem', 'Perlestamme', 'ビーズの軸'],
        leaves: ['Leaves', 'Blader', '葉'],
        blades: ['Blades', 'Bladspisser', '刃の形'],
        ribbons: ['Ribbons', 'Bånd', 'リボン'],
        crossbars: ['Crossbars', 'Tverrstenger', '横棒'],
        hooks: ['Hooks', 'Kroker', 'かぎ形'],
        feathers: ['Feathers', 'Fjær', '羽'],
        chords: ['Chords', 'Tverrlinjer', '渡し線'],
        arches: ['Outward arches', 'Buer utover', '外向きの弧'],
        scallops: ['Inward arches', 'Buer innover', '内向きの弧'],
        chevrons: ['Chevrons', 'Vinkler', 'くの字'],
        notches: ['Notches', 'Hakk', '切り込み'],
        diamondLinks: ['Diamond links', 'Ruteforbindelser', 'ひし形のつなぎ目'],
        crossed: ['Crossed links', 'Kryssede forbindelser', '交差するつなぎ目'],
        woven: ['Woven links', 'Flettede forbindelser', '編み目'],
        forksPattern: ['Forks', 'Gafler', '二股'],
        tipCrystals: ['Crystals', 'Krystaller', 'クリスタル'],
        loops: ['Loops', 'Løkker', '輪っか'],
        crowns: ['Crowns', 'Kroner', '王冠'],
        arrows: ['Arrows', 'Piler', '矢印'],
        buds: ['Buds', 'Knopper', 'つぼみ'],
        narrow: ['Narrow', 'Smal', '狭め'],
        balanced: ['Balanced', 'Middels', '標準'],
        wide: ['Wide', 'Bred', '広め'],
        shallow: ['Shallow', 'Grunn', '浅め'],
        deep: ['Deep', 'Dyp', '深め'],
        open: ['Open', 'Åpen', '開いた'],
        rounded: ['Rounded', 'Rund', '丸い'],
        single: ['Single', 'Enkel', '1本ずつ'],
        paired: ['Paired', 'Dobbel', '2本ずつ'],
        fine: ['Fine', 'Fin', 'ごく細め'],
        light: ['Light', 'Lett', '細め'],
        medium: ['Medium', 'Middels', 'やや控えめ'],
        full: ['Full', 'Fyldig', '標準'],
        bold: ['Bold', 'Kraftig', '太め'],
        oneRing: ['Single ring', 'Én ring', '輪1つ'],
        ringVariant: ['{0} rings · {1}', '{0} ringer · {1}', '輪{0}つ・{1}'],
        polygonVariant: ['{0}-sided polygon', '{0}-kant', '{0}角形'],
        nestedPolygon: ['{0}-sided nested polygon', 'Dobbel {0}-kant', '二重の{0}角形'],
        starVariant: ['{0}-point star · {1}', '{0}-tagget stjerne · {1}', '{0}つのとがりを持つ星・{1}'],
        petalVariant: ['{0} petals · {1}', '{0} kronblader · {1}', '花びら{0}枚・{1}'],
        gearVariant: ['{0}-tooth gear · {1}', 'Tannhjul med {0} tenner · {1}', '歯{0}枚の歯車・{1}'],
        stemVariant: ['{0} · {1}, {2} sections', '{0} · {1}, {2} deler', '{0}・{1}・{2}区画'],
        sectionVariant: ['{0} · {1}, {2}', '{0} · {1}, {2}', '{0}・{1}・{2}'],
        chordVariant: ['{0} chord · span {1}', '{0} tverrlinje · spenn {1}', '渡し線・{0}・幅{1}'],
        strengthVariant: ['{0} · {1}', '{0} · {1}', '{0}・{1}']
    };

    const root = document.documentElement;
    const languageSelect = document.getElementById('language');
    const languageKey = 'pumpkinWorkshop:language';
    let language = 'en';

    try {
        const saved = localStorage.getItem(languageKey);
        if (Object.hasOwn(localeIndex, saved)) language = saved;
    } catch {}

    function translate(key, ...values) {
        const message = messages[key][localeIndex[language]];
        return values.length ? message.replace(/\{(\d+)\}/g, (_, index) => values[index]) : message;
    }

    function applyLanguage() {
        root.lang = language;
        languageSelect.value = language;
        document.title = translate('siteTitle');
        for (const node of document.querySelectorAll('[data-i18n]')) {
            node.textContent = translate(node.dataset.i18n);
        }
        for (const node of document.querySelectorAll('[data-i18n-label]')) {
            node.setAttribute('aria-label', translate(node.dataset.i18nLabel));
        }
        document.dispatchEvent(new Event('workshop:languagechange'));
    }

    languageSelect.addEventListener('change', () => {
        language = languageSelect.value;
        try { localStorage.setItem(languageKey, language); } catch {}
        applyLanguage();
    });

    const views = [...document.querySelectorAll('[data-view]')];
    const launchers = [...document.querySelectorAll('[data-open]')];
    const back = document.getElementById('menu-back');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const themes = { menu: '#171922', pumpkin: '#17100c', snowflake: '#eaf5ff' };
    let currentView;

    function showView() {
        const requested = location.hash.slice(1);
        const view = Object.hasOwn(themes, requested) ? requested : 'menu';
        if (view === currentView) return;
        const previousView = currentView;
        currentView = view;

        for (const dialog of document.querySelectorAll('dialog[open]')) dialog.close();
        for (const section of views) section.hidden = section.dataset.view !== view;
        back.hidden = view === 'menu';
        root.dataset.screen = view;
        themeColor.content = themes[view];

        if (previousView) {
            window.scrollTo(0, 0);
            const focus = view === 'menu'
                ? launchers.find(button => button.dataset.open === previousView)
                : views.find(section => section.dataset.view === view).querySelector('h1');
            focus?.focus({ preventScroll: true });
        }
    }

    for (const button of launchers) {
        button.addEventListener('click', () => {
            const url = new URL(location.href);
            url.hash = button.dataset.open;
            history.pushState({ workshopMenu: true }, '', url);
            showView();
        });
    }

    back.addEventListener('click', () => {
        if (history.state?.workshopMenu) {
            history.back();
        } else {
            const url = new URL(location.href);
            url.hash = '';
            history.replaceState(null, '', url);
            showView();
        }
    });
    window.addEventListener('popstate', showView);
    window.addEventListener('hashchange', showView);

    globalThis.Workshop = Object.freeze({ text: translate });
    applyLanguage();
    showView();

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js').catch(error => console.warn('Offline setup failed.', error));
        });
    }
})();
