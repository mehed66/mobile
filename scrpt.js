
document.getElementById('loginButton').addEventListener('click',function(e){
     e.preventDefault()
     
     const mobileNumber = 12345678910;
     const pinNumber = 1234;

     const mobileNumberVaule = document.getElementById('mobiler-number').value 
     const mobileNumberVauleConverted = parseInt(mobileNumberVaule)

     const pinNumberValue = document.getElementById('pin-number').value
     const pinNumberValueConverted = parseInt(pinNumberValue)

     if(mobileNumberVauleConverted === mobileNumber && pinNumberValueConverted === pinNumber){
         window.location.href = "./main.html"
     }
     else{
          alert("Invalid credentials")
     }
})