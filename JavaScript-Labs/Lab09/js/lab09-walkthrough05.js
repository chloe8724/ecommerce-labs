
// this variable has global scope
var boxClass = 'movingDiv';

function outputBox(num) {
    var box = "<div class='" + boxClass 
        + "' id='div" + num + "'>";

    box += "This is div " + num;
    box += "</div>";

    return box;
}

/* your code goes here */

window.onload = function() {

    var boxes = document.getElementsByClassName("movingDiv");

    for (var i = 0; i < boxes.length; i++) {

        boxes[i].style.backgroundColor = "lightblue";

        boxes[i].style.border = "2px solid blue";

        boxes[i].style.padding = "15px";

    }

};
