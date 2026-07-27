// This function runs after the page has loaded
window.onload = function () {
    var registerForm = document.getElementById("registerForm");
    var orderForm = document.getElementById("orderForm");
    var sameAddress = document.getElementById("sameAddress");
    var cardType = document.getElementById("cardType");
    var cardNumber = document.getElementById("cardNumber");

    if (registerForm) {
        registerForm.onsubmit = validateRegisterForm;
    }

    if (orderForm) {
        orderForm.onsubmit = validateOrderForm;
    }

    if (sameAddress) {
        sameAddress.onclick = copyDeliveryAddress;
    }

    if (cardType) {
        cardType.onchange = updateCardLength;
    }
};

// Checks the registration form
function validateRegisterForm() {
    var errors = [];

    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    var email = document.getElementById("email").value;
    var state = document.getElementById("state").value;
    var address = document.getElementById("address").value;
    var postcode = document.getElementById("postcode").value;

    if (username == "") {
        errors.push("Username is required.");
    }

    if (password == "") {
        errors.push("Password is required.");
    } else if (password.length < 9) {
        errors.push("Password must be at least 9 characters long.");
    }

    if (email == "") {
        errors.push("Email is required.");
    }

    if (state == "") {
        errors.push("Please select a state.");
    }

    if (address == "") {
        errors.push("Address is required.");
    }

    if (postcode == "") {
        errors.push("Postcode is required.");
    } else if (!/^[0-9]{4}$/.test(postcode)) {
        errors.push("Postcode must be 4 digits.");
    }

    if (errors.length > 0) {
        alert(errors.join("\n"));
        return false;
    }

    return true;
}

// Checks the order form
function validateOrderForm() {
    var errors = [];

    var delivery = document.getElementById("delivery").checked;
    var pickup = document.getElementById("pickup").checked;
    var deliveryAddress = document.getElementById("deliveryAddress").value;
    var billingAddress = document.getElementById("billingAddress").value;
    var contactNumber = document.getElementById("contactNumber").value;
    var receiptEmail = document.getElementById("receiptEmail").value;
    var pizzaChoice = document.getElementById("pizzaChoice").value;
    var payPickup = document.getElementById("payPickup").checked;
    var payOnline = document.getElementById("payOnline").checked;
    var cardType = document.getElementById("cardType").value;
    var cardNumber = document.getElementById("cardNumber").value;

    if (!delivery && !pickup) {
        errors.push("Please select delivery or pick-up.");
    }

    if (delivery && deliveryAddress == "") {
        errors.push("Delivery address is required for delivery orders.");
    }

    if (billingAddress == "") {
        errors.push("Billing address is required.");
    }

    if (contactNumber == "") {
        errors.push("Contact number is required.");
    }

    if (receiptEmail == "") {
        errors.push("Email for receipt is required.");
    }

    if (pizzaChoice == "") {
        errors.push("Please select a pizza.");
    }

    if (!payPickup && !payOnline) {
        errors.push("Please select a payment method.");
    }

    if (payOnline) {
        if (cardType == "") {
            errors.push("Please select a credit card type.");
        }

        if (cardNumber == "") {
            errors.push("Credit card number is required.");
        } else if (cardType == "amex" && cardNumber.length != 15) {
            errors.push("American Express card number must be 15 digits.");
        } else if ((cardType == "visa" || cardType == "mastercard") && cardNumber.length != 16) {
            errors.push("Visa and Mastercard numbers must be 16 digits.");
        }
    }

    if (errors.length > 0) {
        alert(errors.join("\n"));
        return false;
    }

    return true;
}

// Copies delivery address into billing address
function copyDeliveryAddress() {
    var deliveryAddress = document.getElementById("deliveryAddress").value;
    var billingAddress = document.getElementById("billingAddress");
    var sameAddress = document.getElementById("sameAddress");

    if (sameAddress.checked) {
        if (deliveryAddress == "") {
            alert("Please enter your delivery address first.");
            sameAddress.checked = false;
        } else {
            billingAddress.value = deliveryAddress;
        }
    }
}

// Changes credit card number length depending on card type
function updateCardLength() {
    var cardType = document.getElementById("cardType").value;
    var cardNumber = document.getElementById("cardNumber");

    if (cardType == "amex") {
        cardNumber.maxLength = 15;
    } else if (cardType == "visa" || cardType == "mastercard") {
        cardNumber.maxLength = 16;
    } else {
        cardNumber.removeAttribute("maxLength");
    }
}