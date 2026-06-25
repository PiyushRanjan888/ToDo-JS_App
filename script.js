let tasks = [];
let currentFilter = "all";
let searchText = "";

window.onload = function () {
    let saved = localStorage.getItem("tasks");
    if(saved){
        tasks = JSON.parse(saved);
    }
    renderAllTask();
};

function addTask(){
    let input = document.getElementById("taskInput");
    let inputText = input.value.trim();
    
    if(!inputText){
        alert("Please Enter a Task");
        return;
    }

    let task = {
        id : Date.now(),
        text : inputText,
        completed : false
    }
    tasks.push(task);
    saveTasks();
    renderAllTask(task);

    input.value = "";
}

function renderTask(task){
    let li = document.createElement("li");
    
    let span = document.createElement("span");
    span.textContent = task.text;

    if(task.completed){
        span.style.textDecoration = "line-through";
        span.style.color = "gray";
    }

    span.onclick = function () {
        task.completed = !task.completed;
        saveTasks();
        renderAllTask();
        // li.style.textDecoration = task.completed? "line-through" : "none";
        // li.style.color = task.completed ? "gray" : "black";
    };

    let editBtn = document.createElement("Button");
    editBtn.textContent = "Edit";

    editBtn.onclick = function (e) {
        e.stopPropagation();
        let newText = prompt("Edit your task", task.text);
        if(newText != null && newText.trim() != ""){
            task.text = newText.trim();
            saveTasks();
            renderAllTask();
        }
    } 

    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";

    delBtn.onclick = function (e) {
        e.stopPropagation();
        tasks = tasks.filter(t => t.id !== task.id);
        saveTasks();
        renderAllTask();
        // li.remove();
    };

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(delBtn);

    document.getElementById("taskList").appendChild(li);
}

function renderAllTask(){
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    let filteredTask = tasks;

    if(currentFilter === "active"){
        filteredTask = tasks.filter(task => !task.completed);
    }
    else if(currentFilter === "completed"){
        filteredTask = tasks.filter(task => task.completed);
    }

    if(searchText){
        filteredTask = filteredTask.filter(task => task.text.toLowerCase().includes(searchText));
    }

    filteredTask.forEach(task => renderTask(task));
}

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function setFilter(filter){
    currentFilter = filter;
    renderAllTask();
    updateActiveButton(filter);
}

function updateActiveButton(filter) {
    let buttons = document.querySelectorAll("button");

    buttons.forEach(btn => {
        btn.classList.remove("active");
    });

    document.getElementById(filter + "Btn")?.classList.add("active");
}

function searchTasks() {
    let input = document.getElementById("searchInput");
    searchText = input.value.toLowerCase();
    renderAllTask();
}