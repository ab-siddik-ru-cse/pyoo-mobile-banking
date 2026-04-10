function showOnlyID(id){
    const payment = document.getElementById('transactions');
    const addMoney = document.getElementById('add-money');
    const cashOut = document.getElementById('cash-out');    
    payment.classList.add('hidden');
    addMoney.classList.add('hidden');
    cashOut.classList.add('hidden');

    document.getElementById(id).classList.remove('hidden');

}