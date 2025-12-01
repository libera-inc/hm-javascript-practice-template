const initializeForm = () => {
    // 要素の取得
    const nameInput = document.querySelector(".js-form-text");
    const submitButton = document.querySelector(".js-button");

    // 入力フィールドの変更を監視
    nameInput.addEventListener("input", () => {
        // ① 名前が入力されているかチェック（空白文字だけの場合も無効とする） / if文のtrueの箇所を変更する
        if (true) {
            // ② 入力があればボタンのdisabled属性を削除
        } else {
            // ③ 入力がなければボタンを無効化
        }
    });
};

// 関数を実行
initializeForm();
