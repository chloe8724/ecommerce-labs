/* put your animation code here */

$(document).ready(function() {

    $("#box").css({
        "position": "relative",
        "width": "100px",
        "height": "100px",
        "background-color": "orange"
    });

    $("#commandLine button").click(function() {

        $("#box").stop(true, true);

        $("#box")
            .animate({
                left: "200px",
                width: "150px",
                height: "150px"
            }, 1000)

            .animate({
                opacity: 0.3
            }, 1000)

            .animate({
                left: "0px",
                width: "100px",
                height: "100px",
                opacity: 1
            }, 1000);

    });

});


