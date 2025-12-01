const initializeImageGallery = () => {
    // メイン画像の要素を取得
    const mainImage = document.getElementById("js-main-image");

    // サムネイルボタンの要素を取得
    const thumbnailButtons = document.querySelectorAll(".js-thumbnail-button");

    // 各サムネイルボタンにクリックイベントを設定
    thumbnailButtons.forEach((button) => {
        button.addEventListener("click", () => {
            // ① クリックされたボタン内の画像のsrc属性を取得
            // ② メイン画像のsrc属性を更新
        });
    });
};

// 関数を実行
initializeImageGallery();
