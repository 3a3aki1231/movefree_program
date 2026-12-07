// main.js の ready 関数内に追記
jQuery(document).ready(function($) {
    // ... 演習1, 2のコード ...

    // 演習3: アコーディオンUI
    $('.accordion-title').on('click', function() {
        // クリックされたタイトルの次の要素をスライドで表示/非表示
        $(this).next('.accordion-content').slideToggle();
    });
});
