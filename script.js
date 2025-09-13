let submitbtn = document.getElementById("submitbtn");
let text = document.getElementById("task");
let tasklist = document.getElementById("tasklist");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [] ;
renderTasks();

submitbtn.addEventListener("click",() => {
    let tasktext = text.value.trim();
    if (tasktext === "") return;

    tasks.push(tasktext);
    text.value = "";
    saveAndRender();
});

function deletelist(index){
    tasks.splice(index,1);
    saveAndRender();
}

function saveAndRender(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
    renderTasks();
}

function renderTasks(){
    tasklist.innerHTML = "";
    tasks.forEach((task,index) => {
        let li=document.createElement("li");
        li.textContent = task;

        let delBtn = document.createElement("button");
        delBtn.textContent = "X";
        delBtn.classList.add("delete");
        delBtn.onclick = () => deletelist(index);
        li.appendChild(delBtn);
    tasklist.appendChild(li);
    });
}
