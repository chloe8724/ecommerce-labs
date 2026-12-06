
var button = document.getElementById("testButton");

var count = 0;

button.addEventListener("click", function() {

    count++;

    console.log("Button clicked");

    console.log("Count = " + count);

    document.getElementById("result").innerHTML =
        "Count = " + count;

});
