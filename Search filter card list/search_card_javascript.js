const searchinput = document.getElementById("search-input")
const cardcontainer = document.getElementById("card-container")
const noresult = document.getElementById("no-result")

const products = [ 
    "Laptop",
    "Mouse",
    "Keyboard",
    "Mobile",
    "Lamp",
    "Monitor",
    "Headphones"
]

searchinput.addEventListener('keyup',() => {
    const searchtext = searchinput.value.toLowerCase()

    if(searchtext === ""){
        cardcontainer.innerHTML = ""
        noresult.classList.add("hidden")
        return
    }
    const filtered = products.filter(product => product.toLowerCase().includes(searchtext))
    
    cardcontainer.innerHTML = ""
    if(filtered.length === 0){
        noresult.classList.remove("hidden")
    }
    else{
        noresult.classList.add("hidden")
    }

    filtered.forEach(product => {
        const card = document.createElement("div")
        card.className = "p-2 bg-gray-500 text-white rounded"
        card.textContent = product
        cardcontainer.appendChild(card)
    })
})
