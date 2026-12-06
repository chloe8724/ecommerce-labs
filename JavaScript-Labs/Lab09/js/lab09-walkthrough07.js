/* code goes here */
window.onload = function() {

    var form = document.forms["sampleForm"];

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        var name = document.getElementById("name").value;

        var phone = document.getElementById("phone").value;

        var email = document.getElementById("email").value;

        alert("Registration successful!"
            + "\nName: " + name
            + "\nPhone: " + phone
            + "\nEmail: " + email);

    });

};


