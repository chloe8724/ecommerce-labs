/* try the different selection calls here */
$(document).ready(function() {

    var title = $("#pageTitle").text();

    var images = $("img").length;

    var buttons = $(".btn").length;

    $("#msgArea").val(
        "Page title: " + title
        + "\nNumber of images: " + images
        + "\nNumber of buttons: " + buttons
    );

    $("#pageTitle").css("color", "blue");

    $("img").css("border", "3px solid orange");

});


