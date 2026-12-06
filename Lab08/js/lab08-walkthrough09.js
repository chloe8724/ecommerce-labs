/* code goes here */

var calculateTotal = function(price, quantity, tax) {
    return price * quantity + tax;
};

var formatCurrency = function(amount) {
    return "$" + amount.toFixed(2);
};
