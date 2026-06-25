let form = document.querySelector(".myForm")

let email = document.querySelector("#email")
let password = document.querySelector("#password")
let error = document.querySelector(".error")
let users = [
    {
        id:5565,
        email:"bek@gmail.com",
        password:'1234'
    },
    {
        id:55955,
        email:"jas@gmail.com",
        password:'268126'
    },
    {
        id:55326,
        email:"ota@gmail.com",
        password:'652691'
    },
]

form.addEventListener("submit",(e)=>{
    e.preventDefault()


if(email.value ===""|| password.value ===""){
    error.textContent = "email yoki parol kiritilmagan"
}else{
    error.textContent = ""
}


let fresh = users.find(item=>item)
console.log(fresh);


if(fresh && fresh.email===email.value && fresh.password===password.value){
 console.log("yes");
 window.location.href = "./home.html"
    
}else{
    console.log("no");
    error.textContent = "parol yoki login xato"
    
}





   

})

