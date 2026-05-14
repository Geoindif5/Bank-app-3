var current_balance_el = document.getElementById('current_balance_el');
var entered_amount_el = document.getElementById('entered_amount_el');
var error_msg = document.getElementById('error_msg');

function credit() {
    var amount = entered_amount_el.value;

    if (amount === "") {
        error_msg.innerText = "Please enter amount.";
        return;
    }
    if (Number(amount) <= 0) {
        error_msg.innerText = "Please enter amount greater than 0";
        return;
    }

    error_msg.innerText = "";
    var account_balance = Number(current_balance_el.innerText) + Number(amount);
    current_balance_el.innerHTML = Number(account_balance);
    entered_amount_el.value = "";
}

function debit() {
    var amount = entered_amount_el.value;
    var current_balance = Number(current_balance_el.innerText);

    if (amount === "") {
        error_msg.innerText = "Please enter amount.";
        return;
    }
    if (Number(amount) <= 0) {
        error_msg.innerText = "Please enter amount greater than 0";
        return;
    }

    if (Number(amount) > current_balance) {
        error_msg.innerText = "You don't have balance. Please enter lesser amount.";
        return;
    }

    error_msg.innerText = "";
    var account_balance = current_balance - Number(amount);
    current_balance_el.innerHTML = Number(account_balance);
    entered_amount_el.value = "";
}