
$(document).ready(function() {

    $(".animLoading").hide();

    $("#consume").click(function() {

        $("#results ul").empty();

        $(".animLoading").show();

        $("#consume").prop("disabled", true);

        $.ajax({

            url: "https://jsonplaceholder.typicode.com/users",

            type: "GET",

            dataType: "json"

        })

        .done(function(data) {

            for (var i = 0; i < data.length; i++) {

                $("#results ul").append(
                    "<li>" + data[i].name
                    + " - " + data[i].email
                    + "</li>"
                );

            }

        })

        .fail(function() {

            $("#results ul").append(
                "<li>Unable to load data.</li>"
            );

        })

        .always(function() {

            $(".animLoading").hide();

            $("#consume").prop("disabled", false);

        });

    });

});
