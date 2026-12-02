document.addEventListener("DOMContentLoaded", () => {

    // サブタイトルを取得
    const subtitle = document.querySelector(".hero-subtitle");

    // 要素が存在する場合のみ実行
    if (subtitle) {
        subtitle.classList.add("show");
    }

});