$(document).ready(function() {

    $("figure").show();
    $("figure img").show();

    $("#btnFadeIn").click(function() {
        $("figure img").fadeIn(1000);
    });

    $("#btnFadeOut").click(function() {
        $("figure img").fadeOut(1000);
    });

    $("#btnFade").click(function() {
        $("figure img").fadeToggle(1000);
    });

    $("#btnSlideUp").click(function() {
        $("figure img").slideUp(1000);
    });

    $("#btnSlideDown").click(function() {
        $("figure img").slideDown(1000);
    });

    $("#btnSlide").click(function() {
        $("figure img").slideToggle(1000);
    });

});