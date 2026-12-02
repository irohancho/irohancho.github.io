
// 共通パーツを読み込む関数
async function loadComponent(id, filePath) {

    try {
        // HTMLファイルを取得
        const response = await fetch(filePath);

        // 読み込みに失敗した場合
        if (!response.ok) {
            throw new Error(`読み込み失敗: ${filePath}`);
        }

        // HTMLをテキストとして取得
        const html = await response.text();

        // 指定された場所にHTMLを挿入
        const element = document.getElementById(id);

        if (element) {
            element.innerHTML = html;
        }

    } catch (error) {
        console.error(error);
    }
}


// ページ読み込み時に実行
async function initCommon() {

    await Promise.all([
        loadComponent("header", "commonUI/header.html"),
        loadComponent("sidebar", "commonUI/sidebar.html"),
        loadComponent("footer", "commonUI/footer.html")
    ]);

}


// 初期化
initCommon();
