/* code goes here */
var title = document.getElementById("pageTitle");

var stories = document.getElementById("stories");

var message = document.getElementById("msgArea");

message.value = "Parent of title: " + title.parentNode.nodeName;

message.value += "\nNext sibling: " 
    + title.nextElementSibling.nodeName;

message.value += "\nNumber of children: " 
    + stories.children.length;

message.value += "\nFirst child: " 
    + stories.firstElementChild.nodeName;

message.value += "\nLast child: " 
    + stories.lastElementChild.nodeName;
