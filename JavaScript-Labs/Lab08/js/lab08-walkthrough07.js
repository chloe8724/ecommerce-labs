/* add code here */

var countries = ["Vietnam", "China", "Japan", "Korea"];

document.write("First country: " + countries[0]);
document.write("<br>Second country: " + countries[1]);
document.write("<br>Number of countries: " + countries.length);

document.write("<h3>List of countries:</h3>");

for (var i = 0; i < countries.length; i++) {
    document.write(countries[i] + "<br>");
}

countries.push("Thailand");

document.write("<h3>After adding a country:</h3>");

for (var i = 0; i < countries.length; i++) {
    document.write(countries[i] + "<br>");
}

