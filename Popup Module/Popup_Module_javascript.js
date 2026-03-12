const openBtn = document.getElementById("open-btn");
const closeBtn = document.getElementById("close-btn");
const modal = document.getElementById("modal-container");
const addBtn = document.getElementById("add-btn");
const titleInput = document.getElementById("title-input");
const paraInput = document.getElementById("para-input");
const contentContainer = document.getElementById("content-container");

let cards = JSON.parse(localStorage.getItem("cards")) || [];

// OPEN MODAL
openBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
});

// CLOSE MODAL
closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
});

// CLICK OUTSIDE CLOSE
modal.addEventListener("click",(e)=>{
    if(e.target === modal){
        modal.classList.add("hidden");
    }
});

// SAVE TO LOCAL STORAGE
function saveData(){
    localStorage.setItem("cards", JSON.stringify(cards));
}

// DISPLAY CARDS
function displayCards(){

    contentContainer.innerHTML = "";

    cards.forEach((card,index)=>{

        const box = document.createElement("div");
        box.className = "bg-white p-4 rounded shadow w-[300px]";

        const h2 = document.createElement("h2");
        h2.textContent = card.title;
        h2.className = "text-lg font-bold";

        const p = document.createElement("p");
        p.textContent = card.para;
        p.className = "text-gray-600 mb-3";

        // EDIT BUTTON
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "bg-yellow-400 px-3 py-1 rounded mr-2 cursor-pointer select-none";

        editBtn.onclick = () => {

            titleInput.value = card.title;
            paraInput.value = card.para;

            cards.splice(index,1);
            saveData();
            displayCards();

            modal.classList.remove("hidden");
        };

        // DELETE BUTTON
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "bg-red-500 text-white px-3 py-1 rounded cursor-pointer select-none";

        deleteBtn.onclick = () => {
            cards.splice(index,1);
            saveData();
            displayCards();
        };

        box.appendChild(h2);
        box.appendChild(p);
        box.appendChild(editBtn);
        box.appendChild(deleteBtn);

        contentContainer.appendChild(box);
    });
}

// ADD CARD
addBtn.addEventListener("click",()=>{

    const title = titleInput.value;
    const para = paraInput.value;

    if(title === "" || para === "") return;

    cards.push({
        title:title,
        para:para
    });

    saveData();
    displayCards();

    titleInput.value="";
    paraInput.value="";

    modal.classList.add("hidden");
});

// LOAD SAVED DATA
displayCards();