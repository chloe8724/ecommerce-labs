/* try the different advanced selection calls here */

$(document).ready(function() {

    $("input[type='text']").css(
        "background-color", "lightyellow"
    );

    $("input[type='password']").css(
        "background-color", "lightblue"
    );

    $("input:first").focus();

    $("form input:last").css(
        "border", "2px solid orange"
    );

    $("form button").click(function(event) {

        event.preventDefault();

        var username = $("#username").val();

        var email = $("#email").val();

        var pass1 = $("#pass1").val();

        var pass2 = $("#pass2").val();

        if (username == "" || email == "" || pass1 == "") {

            $("#errors").removeClass("hidden")
                .text("Please complete all fields.")
                .css("color", "red");

        } else if (pass1 != pass2) {

            $("#errors").removeClass("hidden")
                .text("Passwords do not match.")
                .css("color", "red");

        } else {

            $("#errors").removeClass("hidden")
                .text("Registration successful!")
                .css("color", "green");

        }

    });

});


