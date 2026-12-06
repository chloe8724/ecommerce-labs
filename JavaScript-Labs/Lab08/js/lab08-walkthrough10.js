/* code goes here */

var product = {
    name: "T-Shirt",
    price: 15,
    quantity: 2,

    calculateTotal: function() {
        return this.price * this.quantity;
    }
};

document.write("<h2>Product Information</h2>");

document.write("Product name: " + product.name);
document.write("<br>Price: $" + product.price.toFixed(2));
document.write("<br>Quantity: " + product.quantity);
document.write("<br>Total: $" + product.calculateTotal().toFixed(2));