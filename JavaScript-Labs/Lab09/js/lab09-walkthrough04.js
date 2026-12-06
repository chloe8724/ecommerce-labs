/* code goes here */
var button = document.getElementById("testButton");

var image = document.getElementById("mainImage");

button.addEventListener("click", function() {

    if (image.style.display == "none") {

        image.style.display = "block";

        button.innerHTML = "Hide";

    } else {

        image.style.display = "none";

        button.innerHTML = "Show";

    }

});

