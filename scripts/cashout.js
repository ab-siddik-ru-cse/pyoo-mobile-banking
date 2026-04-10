const loginButton = document.getElementById('cashout-button');
loginButton.addEventListener('click', function () {
    // get phone number 
    const inputNumber = document.getElementById('input-number');
    const phoneNumber = inputNumber.value;
    // get amount number 
    const amountNumber = document.getElementById('input-amount');
    const amount = parseFloat(amountNumber.value);
    // get pin number 
    const inputPin = document.getElementById('input-pin');
    const pinNumber = inputPin.value;
    // get main balance
    const mainBalance = parseFloat(document.getElementById('main-balance').innerText);
    // condition checking
    if (amount <= mainBalance) {
        alert('Cash out Successful.');
        document.getElementById('main-balance').innerText = (mainBalance - amount);
    }
    else {
        alert('Your Balance is Low.');
    }
})