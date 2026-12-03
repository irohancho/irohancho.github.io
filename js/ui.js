// ========================================
// 共通UIの定義
// ========================================

const UI = {
    // ヘッダー
    header: `
        <header class="site-header">
            <div class="site-header__inner">
                <a href="../pages/home.html" class="site-logo">いろは班長 official</a>
                <p class="site-header__description">Illustration Portfolio</p>
            </div>
        </header>
    `,
    // サイドバー
    sidebar: `
    <aside class="site-sidebar" id="siteSidebar">
        <nav class="site-nav" aria-label="サイト内メニュー">

            <!-- ドラッグ操作する部分 -->
            <div class="site-sidebar__drag-handle" data-sidebar-drag-handle>
                <h2 class="site-nav__title">MENU</h2>
            </div>

            <ul class="site-nav__list">
                <li><a href="../pages/home.html" data-page-link="home">HoME</a></li>
                <li><a href="../pages/about.html" data-page-link="about">ABoUT</a></li>
                <li><a href="../pages/gallery.html" data-page-link="gallery">GALLERY</a></li>
                <li><a href="../pages/contact.html" data-page-link="contact">CoNTACT</a></li>
            </ul>

        </nav>
    </aside>
`,    // フッター
    footer: `
        <footer class="site-footer">
            <div class="site-footer__inner">
                <small>Copyright © いろは班長 All Rights Reserved.</small>
                <a href="#top">PAGE ToP</a>
            </div>
        </footer>
    `
};


// ========================================
// 共通UIの生成
// ========================================

function loadUI() {

    // 共通UIを配置する場所を取得
    const targets = document.querySelectorAll("[data-include]");

    // 各UIを生成
    targets.forEach(target => {

        const name = target.dataset.include;

        if (!UI[name]) {
            console.warn(`定義されていないUIです: ${name}`);
            return;
        }

        target.innerHTML = UI[name];

    });

    // サイドバーの操作を初期化
    initSidebar();

    // ====================================
    // 現在のページに対応するメニューを強調
    // ====================================

    const currentPage = document.body.dataset.page;

    document.querySelectorAll("[data-page-link]").forEach(link => {

        if (link.dataset.pageLink === currentPage) {
            link.setAttribute("aria-current", "page");
        }

    });

}


// ========================================
// 実行
// ========================================

document.addEventListener("DOMContentLoaded", loadUI);



// JavaScriptが有効であることを記録
document.documentElement.classList.add("js");

// 表示を監視
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            // 画面に入ったら表示
            entry.target.classList.add("is-visible");

            // 一度表示したら監視を終了
            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.25
});

// 対象を監視
document.querySelectorAll(".reveal").forEach(element => {

    observer.observe(element);

});



// ========================================
// メッセージウィンドウ
// ========================================

// メッセージウィンドウが存在するページだけ実行
const msgWindow = document.getElementById("msgWindow");
const speakerEl = document.getElementById("speakerName");
const textEl = document.getElementById("msgText");
const indicatorEl = document.getElementById("nextIndicator");

if (msgWindow && speakerEl && textEl && indicatorEl) {

    const dialogues = [
        { speaker: "", text: "いろは班長の公式Webサイト" },
        { speaker: "いろは班長", text: "イラストレーターの いろは班長" },
        { speaker: "いろは班長", text: "美少女キャラクターからゲームUIまで幅広いグラフィカルな\nデザイン・アートを手掛ける" },
        { speaker: "いろは班長", text: "同人誌、同人ゲームの展開" },
        { speaker: "いろは班長", text: "かわいいオリジナルキャラクター" },
        { speaker: "いろは班長", text: "ご依頼は「CONTACT」から" },
    ];

    let lineIndex = 0;
    let charIndex = 0;
    let timerId = null;
    let isTyping = false;

    const SPEED_MS = 45;

    function startLine(index) {
        clearTimeout(timerId);

        const item = dialogues[index];

        speakerEl.textContent = item.speaker;
        speakerEl.style.display = item.speaker ? "inline-block" : "none";

        textEl.textContent = "";
        charIndex = 0;
        isTyping = true;

        indicatorEl.classList.add("hidden");

        typeNextChar(item.text);
    }

    function typeNextChar(fullText) {

        if (charIndex < fullText.length) {

            textEl.textContent += fullText[charIndex];
            charIndex += 1;

            timerId = setTimeout(() => {
                typeNextChar(fullText);
            }, SPEED_MS);

        } else {

            isTyping = false;
            indicatorEl.classList.remove("hidden");

        }
    }

    function handleAdvance() {

        const current = dialogues[lineIndex];

        if (isTyping) {

            clearTimeout(timerId);

            textEl.textContent = current.text;
            charIndex = current.text.length;

            isTyping = false;
            indicatorEl.classList.remove("hidden");

            return;
        }

        lineIndex += 1;

        if (lineIndex < dialogues.length) {

            startLine(lineIndex);

        } else {

            msgWindow.style.display = "none";

        }
    }

    msgWindow.addEventListener("click", handleAdvance);

    msgWindow.addEventListener("keydown", (e) => {

        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleAdvance();
        }

    });

    startLine(0);

}



// ========================================
// サイドバーのドラッグ操作
// ========================================

function initSidebar() {

    const sidebar = document.querySelector("#siteSidebar");
    const dragHandle = document.querySelector("[data-sidebar-drag-handle]");

    if (!sidebar || !dragHandle) return;


    // ====================================
    // ドラッグ操作
    // ====================================

    let dragging = false;

    let offsetX = 0;
    let offsetY = 0;


    // ドラッグ開始
    dragHandle.addEventListener("pointerdown", (e) => {

        // 左クリック・タッチ操作のみ
        if (e.button !== 0) return;

        const rect = sidebar.getBoundingClientRect();

        dragging = true;

        // マウス位置とサイドバー左上の距離を保存
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        // 現在位置をCSSに反映
        sidebar.style.left = `${rect.left}px`;
        sidebar.style.top = `${rect.top}px`;

        // right / bottom の指定を解除
        sidebar.style.right = "auto";
        sidebar.style.bottom = "auto";

        // ポインターを保持
        dragHandle.setPointerCapture(e.pointerId);

        dragHandle.classList.add("is-dragging");

        e.preventDefault();

    });


    // ドラッグ中
    dragHandle.addEventListener("pointermove", (e) => {

        if (!dragging) return;

        // サイドバーのサイズ
        const width = sidebar.offsetWidth;
        const height = sidebar.offsetHeight;

        // 移動可能な最大位置
        const maxX = Math.max(0, window.innerWidth - width);
        const maxY = Math.max(0, window.innerHeight - height);

        // マウス位置からサイドバーの座標を計算
        const x = e.clientX - offsetX;
        const y = e.clientY - offsetY;

        // 画面内に収まるように制限
        const left = Math.min(Math.max(0, x), maxX);
        const top = Math.min(Math.max(0, y), maxY);

        sidebar.style.left = `${left}px`;
        sidebar.style.top = `${top}px`;

    });


    // ドラッグ終了
    function stopDragging(e) {

        dragging = false;

        dragHandle.classList.remove("is-dragging");

        if (dragHandle.hasPointerCapture(e.pointerId)) {
            dragHandle.releasePointerCapture(e.pointerId);
        }

    }

    dragHandle.addEventListener("pointerup", stopDragging);
    dragHandle.addEventListener("pointercancel", stopDragging);


    // ====================================
    // 画面サイズ変更時の位置調整
    // ====================================

    window.addEventListener("resize", () => {

        const rect = sidebar.getBoundingClientRect();

        const maxX = Math.max(0, window.innerWidth - sidebar.offsetWidth);
        const maxY = Math.max(0, window.innerHeight - sidebar.offsetHeight);

        sidebar.style.left = `${Math.min(Math.max(0, rect.left), maxX)}px`;
        sidebar.style.top = `${Math.min(Math.max(0, rect.top), maxY)}px`;

    });

}




// =========================
// カード：画像ポップアップ
// =========================

const imageModal = document.querySelector("#imageModal");

// ポップアップが存在するページだけ実行
if (imageModal) {

    const modalImage = imageModal.querySelector(".image-modal__image");
    const modalClose = imageModal.querySelector(".image-modal__close");

    // 画像をポップアップ表示
    function openImageModal(card) {

        const cardImage = card.querySelector(".card__image");

        if (!cardImage) return;

        modalImage.src =
            cardImage.dataset.full ||
            cardImage.currentSrc ||
            cardImage.src;

        modalImage.alt = cardImage.alt;

        imageModal.showModal();
    }

    // カードのクリック
    document.querySelectorAll(".card").forEach(card => {

        card.addEventListener("click", event => {

            if (event.target.closest("a, button, input, select, textarea")) {
                return;
            }

            openImageModal(card);
        });

        // キーボード操作
        card.addEventListener("keydown", event => {

            if (event.target !== card) return;

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openImageModal(card);
            }
        });

    });

    // 閉じるボタン
    modalClose.addEventListener("click", () => {
        imageModal.close();
    });

    // 背景クリックで閉じる
    imageModal.addEventListener("click", event => {

        if (event.target === imageModal) {
            imageModal.close();
        }

    });

}