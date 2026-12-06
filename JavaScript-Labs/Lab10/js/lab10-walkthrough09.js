
$(document).ready(function() {

    $("#consume").click(function() {

        $("#results").html("Loading...");

        $.get(
            "https://jsonplaceholder.typicode.com/users",

            function(data) {

                $("#results").html("<h2>User List</h2>");

                for (var i = 0; i < data.length; i++) {

                    $("#results").append(
                        "<p>" + data[i].name
                        + " - " + data[i].email
                        + "</p>"
                    );

                }

            }

        ).fail(function() {

            $("#results").html("Unable to load data.");

        });

    });

});
