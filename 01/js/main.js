const initializeColorBox = () => {
    // 要素の取得
    const colorBox = document.getElementById("js-color-box");
    const redButton = document.getElementById("js-red-button");
    const blueButton = document.getElementById("js-blue-button");
    const greenButton = document.getElementById("js-green-button");
    const resetButton = document.getElementById("js-reset-button");

    // 赤色ボタンのイベント
    redButton.addEventListener("click", () => {
        // ① colorBoxからis-color-box-blueとis-color-box-greenを取る
        // ② colorBoxにis-color-box-redを付与する
    });

    // 青色ボタンのイベント
    blueButton.addEventListener("click", () => {
        // 赤色ボタンと同じように作る
    });

    // 緑色ボタンのイベント
    greenButton.addEventListener("click", () => {
        // 赤色ボタンと同じように作る
    });

    // リセットボタンのイベント
    resetButton.addEventListener("click", () => {
        // colorBoxからis-color-box-red / is-color-box-blue / is-color-box-greenを取る
    });
};

// 関数を実行
initializeColorBox();
