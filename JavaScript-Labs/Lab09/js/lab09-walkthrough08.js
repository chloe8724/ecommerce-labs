/* code goes here */

window.onload = function() {

    var form = document.getElementById("sampleForm");

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        var name = document.getElementById("name").value.trim();

        var phone = document.getElementById("phone").value.trim();

        var email = document.getElementById("email").value.trim();

        var pass = document.getElementById("pass").value;

        var errors = document.getElementById("errors");

        var message = "";

        if (name == "") {
            message += "Name is required.<br>";
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            message += "Phone must contain 10 digits.<br>";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            message += "Invalid email address.<br>";
        }

        if (pass.length < 6) {
            message += "Password must have at least 6 characters.<br>";
        }

        if (message != "") {

            errors.innerHTML = message;

            errors.style.color = "red";

        } else {

            errors.innerHTML = "Registration successful!";

            errors.style.color = "green";

        }

    });

};

