pin = 1234;

document.getElementById('add-money-btn').addEventListener('click',function(e){
     e.preventDefault()

     const bank = document.getElementById('bank').value
     const accontNumber = document.getElementById('acconut-number').value
     const addAmount = parseInt(document.getElementById('add-amount').value)
     const pinNumber = document.getElementById('add-pin').value
     const availableBalance = parseInt(document.getElementById('available-balance').innerText)
     
     if(accontNumber.length <11){
          alert("Enter Your Accondt Number")
          return;
     }

     if(pinNumber != pin){
          alert("Enter Your pin Number")
          return; 
     }
     const totalBalance = addAmount + availableBalance
     document.getElementById('available-balance').innerText = totalBalance
})