document.addEventListener("DOMContentLoaded", () => {

    // サブタイトルを取得
    const subtitle = document.querySelector(".hero-subtitle");

    // 要素が存在する場合のみ実行
    if (subtitle) {
        subtitle.classList.add("show");
    }

});

// TOPバナーのスクロール連動
document.addEventListener("DOMContentLoaded", () => {

    // 対象のバナーをすべて取得
    const banners = document.querySelectorAll(".ow-top-banner");

    // IntersectionObserverに対応している場合のみ実行
    if (!("IntersectionObserver" in window)) return;

    // バナーが画面内に入ったことを検知
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");

                // 一度表示したら監視を終了
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    // 各バナーの監視を開始
    banners.forEach((banner) => {
        observer.observe(banner);
    });

});