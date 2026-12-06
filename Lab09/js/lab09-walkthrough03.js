/* code goes here */
var title = document.getElementById("pageTitle");

title.innerHTML = "Modified DOM Example";

title.style.color = "blue";

var images = document.getElementsByTagName("img");

images[0].style.border = "5px solid red";

var iconList = document.getElementById("iconList");

var oldItem = document.getElementById("deleteThisOne");

iconList.removeChild(oldItem);

var newItem = document.createElement("li");

newItem.innerHTML = '<div class="col-md-3">'
    + '<div class="center-icons">'
    + '<i class="fa fa-users fa-3x"></i>'
    + '<div class="count-number">100</div>'
    + '<span class="count-title">customers</span>'
    + '</div></div>';

iconList.appendChild(newItem);
