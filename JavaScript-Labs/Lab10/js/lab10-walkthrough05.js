$(document).ready(function() {

    $(".panel").prepend(
        "<h2>New Heading</h2>"
    );

    $(".panel").append(
        "<p>New content added by jQuery</p>"
    );

    $(".panel").before(
        "<h1>Before the panel</h1>"
    );

    $(".panel").after(
        "<p>After the panel</p>"
    );

    $(".panel").css({
        "display": "flex",
        "flex-direction": "column",
        "justify-content": "center",
        "align-items": "center",
        "width": "350px",
        "height": "auto",
        "padding": "20px",
        "box-sizing": "border-box",
        "text-align": "center",
        "font-size": "16px"
    });

});