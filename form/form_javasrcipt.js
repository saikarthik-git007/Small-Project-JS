const form = document.getElementById("signup-form")
const nameid = document.getElementById("name-id")
const emailid = document.getElementById("email-id")
const passwordid = document.getElementById("password-id")
const confpassid = document.getElementById("conf-pass-id")
const nameerror = document.getElementById("name-error")
const emailerror = document.getElementById("email-error")
const passworderror = document.getElementById("passworderror")
const confpasserror = document.getElementById("conf-pass-error")

form.addEventListener('click',(e) => {
    e.preventDefault()
    nameerror.textContent = ""
    emailerror.textContent = ""
    passworderror.textContent = ""
    confpasserror.textContent = ""

    let valid = true

    if(nameid.value.trim() === ""){
        nameerror.textContent = "Name is required"
        valid = false
    }

    const emailpattern = /^[^\s@]+@[^\S@]+\.[^\S@]+$/
    if(!emailpattern.test(emailid.value)){
        emailerror.textContent = "Enter a valid email"
        valid = false
    }

    if(passwordid.value.length < 8){
        passworderror.textContent = "Password must be at least 8 characters"
        valid = false
    }

    if(passwordid.value !== confpassid.value){
        confpasserror.textContent = "Password do not match"
        valid = false
    }

    if(valid){
        alert("Account created successfully")
    }
})