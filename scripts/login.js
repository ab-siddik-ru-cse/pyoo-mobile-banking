const loginButton = document.getElementById('login-button');
loginButton.addEventListener('click',function(){
    // get phone number 
    const inputNumber = document.getElementById('input-number');
    const phoneNumber = inputNumber.value;
    // get pin number 
    const inputPin = document.getElementById('input-pin');
    const pinNumber = inputPin.value;
    // condition checking
    if(phoneNumber==='01797396374' && pinNumber ==='5295'){
        window.location.assign('./pages/home.html');
    }
    else{
        alert('Login Failed.');
    }
})