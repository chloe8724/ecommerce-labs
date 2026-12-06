/* put your animation code here */

$(document).ready(function() {

    $("figure img").mouseenter(function() {

        var image = $(this).attr("src");

        var title = $(this).attr("alt");

        var largeImage = image.replace(
            "/small/", "/medium/"
        );

        $("body").append(
            '<div id="preview" style="position:fixed;'
            + 'top:20px;right:20px;background:white;'
            + 'padding:10px;z-index:9999;'
            + 'border:1px solid gray;">'
            + '<img src="' + largeImage + '" width="300">'
            + '<p>' + title + '</p>'
            + '</div>'
        );

        $("#preview").hide().fadeIn(500);

    });

    $("figure img").mouseleave(function() {

        $("#preview").remove();

    });

});

