/* code goes here */
var title = document.getElementById("pageTitle");

var message = document.getElementById("msgArea");

var images = document.getElementsByTagName("img");

var buttons = document.getElementsByClassName("btn");

message.value = "Page title: " + title.innerHTML;

message.value += "\nNumber of images: " + images.length;

message.value += "\nNumber of buttons: " + buttons.length;
