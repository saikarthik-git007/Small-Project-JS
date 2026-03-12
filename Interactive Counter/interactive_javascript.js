let count = 0

const value = document.getElementById("value")
const increasebtn = document.getElementById("increase")
const decreasebtn = document.getElementById("decrease")
const resetbtn = document.getElementById("reset")

function updatecolor(){

    if(count > 0){
        value.className = "text-7xl text-green-500 font-bold"
    }

    else if(count < 0){
        value.className = "text-7xl text-red-500 font-bold"
    }

    else{
        value.className = "text-7xl text-black font-bold"
    }
}

increasebtn.addEventListener('click',function(){
    count++
    value.textContent = count
    updatecolor()
})

decreasebtn.addEventListener('click',function(){
    count--
    value.textContent = count
    updatecolor()
})

resetbtn.addEventListener('click',function(){
    count = 0
    value.textContent = count
    updatecolor();
})