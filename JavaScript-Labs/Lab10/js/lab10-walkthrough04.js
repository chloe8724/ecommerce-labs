/* put your event code here */

$(document).ready(function() {

    $(".panel").mouseenter(function() {

        $(this).css("background-color", "orange");

        $("#message").text("Mouse entered the panel");

    });

    $(".panel").mouseleave(function() {

        $(this).css("background-color", "lightblue");

        $("#message").text("Mouse left the panel");

    });

    $(".panel").click(function() {

        $("#message").text("Panel clicked!");

    });

});


