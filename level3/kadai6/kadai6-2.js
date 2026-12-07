// main.js の ready 関数内に追記
jQuery(document).ready(function($) {
    // ... 演習1のコード ...

    // 演習2: ホバーエフェクト
    $('.box').on('mouseenter', function() {
        $(this).css('background-color', 'lightcoral');
    }).on('mouseleave', function() {
        $(this).css('background-color', 'lightblue');
    });

});
