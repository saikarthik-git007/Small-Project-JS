const taskinput = document.getElementById("task-input")
const addbtn = document.getElementById("add-btn")
const tasklist = document.getElementById("task-list")
const completedcount = document.getElementById("completed-count")
const uncompletedcount = document.getElementById("uncompleted-count")

// SAVE TO LOCAL STORAGE
function savetasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks))
}

let tasks = JSON.parse(localStorage.getItem("tasks")) || []  //

function filtertasks(){
    const completed = tasks.filter(task => task.completed).length
    completedcount.textContent = completed
    uncompletedcount.textContent = tasks.length - completed
}

function displaytasks(){
    tasklist.innerHTML = ""
    tasks.forEach((task,index) => {
        const li = document.createElement("li")
        li.className = "flex justify-between items-center bg-gray-800 p-2 rounded"

        const left = document.createElement("div")
        left.className = "flex items-center gap-2"

        const checkbox = document.createElement("input")
        checkbox.type = "checkbox"
        checkbox.checked = task.completed

        checkbox.addEventListener("change", () => {
            tasks[index].completed = checkbox.checked

            savetasks()
            displaytasks()
        })
        const text = document.createElement("span")
        text.textContent = task.text
        
        if(task.completed){
            text.classList.add("line-through","text-gray-400")
        }

        left.appendChild(checkbox)
        left.appendChild(text)

        const right = document.createElement("div")

        const deletebtn = document.createElement("button")
        deletebtn.textContent = "Delete"
        deletebtn.className = "text-red-400 mr-2"

        deletebtn.onclick = ()=>{
            tasks.splice(index,1)

            savetasks()
            displaytasks()
        }

        const editbtn = document.createElement("button")
        editbtn.textContent = "Edit"
        editbtn.className = "text-blue-400"

        editbtn.onclick = ()=> {
            taskinput.value = task.text
            tasks.splice(index,1)
            savetasks()
            displaytasks()
        }

        right.appendChild(deletebtn)
        right.appendChild(editbtn)

        li.appendChild(left)
        li.appendChild(right)

        tasklist.appendChild(li)
    })
    filtertasks()
}

addbtn.addEventListener('click',()=>{
    const textlist = taskinput.value.trim()
    if(textlist === "") return

    tasks.push({
        text:textlist, 
        completed:false
    })
    taskinput.value=""
    savetasks()
    displaytasks()
})
displaytasks()