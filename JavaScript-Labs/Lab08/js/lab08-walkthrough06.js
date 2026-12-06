/* add code below this */
var today = new Date();

document.write("Current date: " + today);
document.write("<br>Year: " + today.getFullYear());
document.write("<br>Month: " + (today.getMonth() + 1));
document.write("<br>Day: " + today.getDate());

var number = 25;

document.write("<br><br>Number: " + number);
document.write("<br>Square root: " + Math.sqrt(number));
document.write("<br>PI: " + Math.PI);

var message = "Hello World!";

document.write("<br><br>Original string: " + message);
document.write("<br>Uppercase: " + message.toUpperCase());
document.write("<br>Lowercase: " + message.toLowerCase());
document.write("<br>Length: " + message.length);

