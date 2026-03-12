const sliderimage = document.getElementById("slider-image")
const prevbtn = document.getElementById("prev-btn")
const nextbtn = document.getElementById("next-btn")
const dotsconstainer = document.getElementById("dots")

const image = [
"https://picsum.photos/id/1015/600/300",
"https://picsum.photos/id/1016/600/300",
"https://picsum.photos/id/1018/600/300",
"https://picsum.photos/id/1020/600/300",
"https://picsum.photos/id/1024/600/300"
];

let currentIndex = 0

function updateslider(){
    sliderimage.src = image[currentIndex]
    const dots = dotsconstainer.Children
    for(let i = 0; i < dots.length;i++){
        dots[i].classList.remove("bg-black")
    }
    dots[currentIndex].classList.add("bg-black")
}

image.forEach((_,index) => {
    const dot = document.createElement("span")
    dot.className = "w-3 h-3 bg-gray-400 rounded-full cursor-pointer"
    dot.addEventListener('click', () => {
        currentIndex = index
        updateslider()
    })
    dotsconstainer.appendChild(dot)
})

nextbtn.addEventListener('click', () => {
    currentIndex++
    if(currentIndex >= image.length){
        currentIndex = 0
    }
    updateslider()
})

prevbtn.addEventListener('click', () => {
    currentIndex--
    if(currentIndex < 0){
        currentIndex = image.length - 1
    }
    updateslider()
})

setInterval(() => {
    currentIndex++
    if(currentIndex >= image.length){
        currentIndex = 0
    }
    updateslider()
},3000)
updateslider()