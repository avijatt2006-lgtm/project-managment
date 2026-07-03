/*=====================================================
        PROJECT MANAGEMENT SYSTEM
        APP.JS - PART 1
======================================================*/

// ============================
// DOM Elements
// ============================

const sidebar = document.querySelector(".sidebar");
const menuBtn = document.querySelector(".menu-toggle");

const floatingBtn = document.querySelector(".floating-btn");

const cards = document.querySelectorAll(".card");

const actionCards = document.querySelectorAll(".action-card");

const notificationBtn =
document.querySelector(".fa-bell");

const searchInput =
document.querySelector(".search input");

// ============================
// Sidebar Toggle
// ============================

if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        sidebar.classList.toggle("active");

    });

}

// ============================
// Floating Button
// ============================

if(floatingBtn){

floatingBtn.addEventListener("click",()=>{

alert("Create New Project");

});

}

// ============================
// Notification
// ============================

if(notificationBtn){

notificationBtn.addEventListener("click",()=>{

alert("You have 5 new notifications.");

});

}

// ============================
// Search
// ============================

if(searchInput){

searchInput.addEventListener("keyup",()=>{

let value =
searchInput.value.toLowerCase();

cards.forEach(card=>{

let text =
card.innerText.toLowerCase();

if(text.includes(value)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

}

// ============================
// Dashboard Card Hover
// ============================

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-10px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});

// ============================
// Quick Action Cards
// ============================

actionCards.forEach(card=>{

card.addEventListener("click",()=>{

let action =
card.innerText.trim();

alert(action + " Clicked");

});

});

// ============================
// Counter Animation
// ============================

const counters =
document.querySelectorAll(".card h2");

counters.forEach(counter=>{

let target =
counter.innerText.replace(/[^\d]/g,"");

if(target==="") return;

target=parseInt(target);

let count=0;

let speed=Math.max(1,Math.floor(target/100));

let update=()=>{

count+=speed;

if(count>=target){

counter.innerText=
counter.innerText.includes("%")
? target+"%"
:
counter.innerText.includes("₹")
? "₹"+target
:
target;

}else{

counter.innerText=
counter.innerText.includes("%")
? count+"%"
:
counter.innerText.includes("₹")
? "₹"+count
:
count;

requestAnimationFrame(update);

}

}

counter.innerText="0";

update();

});

// ============================
// Card Fade Animation
// ============================

window.addEventListener("load",()=>{

cards.forEach((card,index)=>{

card.style.opacity=0;

setTimeout(()=>{

card.style.transition=".6s";

card.style.opacity=1;

card.style.transform="translateY(0)";

},index*120);

});

});

// ============================
// Welcome Button
// ============================

const welcomeBtn =
document.querySelector(".welcome button");

if(welcomeBtn){

welcomeBtn.addEventListener("click",()=>{

alert("Project Creation Module Coming Soon");

});

}
/*=====================================================
            APP.JS PART 2
            CHARTS
======================================================*/

const barCanvas = document.getElementById("barChart");

if(barCanvas){

new Chart(barCanvas,{

type:"bar",

data:{

labels:[
"Jan",
"Feb",
"Mar",
"Apr",
"May",
"Jun",
"Jul"
],

datasets:[{

label:"Completed Tasks",

data:[32,48,60,55,75,81,92],

backgroundColor:[
"#3B82F6",
"#8B5CF6",
"#06B6D4",
"#10B981",
"#F59E0B",
"#EF4444",
"#6366F1"
],

borderRadius:12,

borderSkipped:false

}]

},

options:{

responsive:true,

maintainAspectRatio:false,

plugins:{

legend:{

display:false

},

title:{

display:true,

text:"Monthly Task Performance",

color:"#ffffff",

font:{

size:18

}

}

},

scales:{

x:{

ticks:{

color:"#ffffff"

},

grid:{

display:false

}

},

y:{

beginAtZero:true,

ticks:{

color:"#ffffff"

},

grid:{

color:"rgba(255,255,255,.08)"

}

}

}

}

});

}

/*=====================================================
            PIE CHART
======================================================*/

const pieCanvas=document.getElementById("pieChart");

if(pieCanvas){

new Chart(pieCanvas,{

type:"doughnut",

data:{

labels:[

"Development",

"Design",

"Testing",

"Documentation"

],

datasets:[{

data:[42,22,18,18],

backgroundColor:[

"#3B82F6",

"#8B5CF6",

"#10B981",

"#F59E0B"

],

hoverOffset:18,

borderWidth:0

}]

},

options:{

responsive:true,

maintainAspectRatio:false,

cutout:"68%",

plugins:{

legend:{

position:"bottom",

labels:{

color:"#ffffff",

padding:20,

font:{

size:14

}

}

}

}

}

});

}

/*=====================================================
      RANDOM DASHBOARD REFRESH
======================================================*/

const dashboardNumbers=document.querySelectorAll(".card h2");

function randomAnalytics(){

dashboardNumbers.forEach(item=>{

let text=item.textContent;

if(text.includes("%")){

let value=Math.floor(Math.random()*15)+80;

item.innerHTML=value+"%";

}

});

}

setInterval(randomAnalytics,12000);

/*=====================================================
        PROGRESS BAR CREATOR
======================================================*/

const progressRows=document.querySelectorAll("tbody tr");

progressRows.forEach(row=>{

const lastCell=row.lastElementChild;

let value=parseInt(lastCell.innerText);

if(isNaN(value)) return;

let progress=document.createElement("div");

progress.style.width="100%";

progress.style.height="8px";

progress.style.background="rgba(255,255,255,.1)";

progress.style.borderRadius="20px";

progress.style.marginTop="8px";

let fill=document.createElement("div");

fill.style.width=value+"%";

fill.style.height="100%";

fill.style.borderRadius="20px";

fill.style.background="linear-gradient(90deg,#3B82F6,#8B5CF6)";

progress.appendChild(fill);

lastCell.appendChild(progress);

});

/*=====================================================
      LIVE CLOCK
======================================================*/

const clock=document.createElement("div");

clock.style.position="fixed";
clock.style.right="25px";
clock.style.top="25px";
clock.style.padding="10px 18px";
clock.style.borderRadius="12px";
clock.style.background="rgba(255,255,255,.08)";
clock.style.backdropFilter="blur(15px)";
clock.style.color="#fff";
clock.style.zIndex="999";

document.body.appendChild(clock);

function updateClock(){

let now=new Date();

clock.innerHTML=now.toLocaleTimeString();

}

updateClock();

setInterval(updateClock,1000);
/*=====================================================
            APP.JS PART 3A
            TASK MANAGEMENT
======================================================*/

// =============================
// Task Elements
// =============================

const taskForm = document.getElementById("taskForm");

const taskName = document.getElementById("taskName");

const taskPriority = document.getElementById("taskPriority");

const taskDate = document.getElementById("taskDate");

const taskTable = document.getElementById("taskTable");

// Store Tasks

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// =============================
// Save Tasks
// =============================

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

// =============================
// Render Tasks
// =============================

function renderTasks(){

    if(!taskTable) return;

    taskTable.innerHTML="";

    tasks.forEach((task,index)=>{

        let row=document.createElement("tr");

        row.innerHTML=`

        <td>${task.name}</td>

        <td>${task.priority}</td>

        <td>${task.date}</td>

        <td>${task.status}</td>

        <td>

        <button class="completeBtn"
        data-id="${index}">

        Complete

        </button>

        <button class="deleteBtn"
        data-id="${index}">

        Delete

        </button>

        </td>

        `;

        taskTable.appendChild(row);

    });

    attachButtons();

}

// =============================
// Add Task
// =============================

if(taskForm){

taskForm.addEventListener("submit",function(e){

    e.preventDefault();

    const task={

        name:taskName.value,

        priority:taskPriority.value,

        date:taskDate.value,

        status:"Pending"

    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskForm.reset();

});

}

// =============================
// Attach Buttons
// =============================

function attachButtons(){

const deleteBtns=document.querySelectorAll(".deleteBtn");

const completeBtns=document.querySelectorAll(".completeBtn");

// Delete

deleteBtns.forEach(btn=>{

btn.onclick=function(){

const id=this.dataset.id;

tasks.splice(id,1);

saveTasks();

renderTasks();

};

});

// Complete

completeBtns.forEach(btn=>{

btn.onclick=function(){

const id=this.dataset.id;

tasks[id].status="Completed";

saveTasks();

renderTasks();

};

});

}

// =============================
// First Load
// =============================

renderTasks();
/*=====================================================
            APP.JS PART 3B
        SEARCH + STATISTICS + TOAST
======================================================*/

// ==============================
// Search Tasks
// ==============================

const taskSearch = document.getElementById("taskSearch");

if(taskSearch){

    taskSearch.addEventListener("keyup", function(){

        const value = this.value.toLowerCase();

        const rows = document.querySelectorAll("#taskTable tr");

        rows.forEach(row=>{

            if(row.innerText.toLowerCase().includes(value)){

                row.style.display="";

            }else{

                row.style.display="none";

            }

        });

    });

}

// ==============================
// Statistics Cards
// ==============================

const totalTaskCard=document.getElementById("totalTasks");

const completedTaskCard=document.getElementById("completedTasks");

const pendingTaskCard=document.getElementById("pendingTasks");

function updateStatistics(){

    const total=tasks.length;

    const completed=tasks.filter(task=>task.status==="Completed").length;

    const pending=total-completed;

    if(totalTaskCard){

        totalTaskCard.innerHTML=total;

    }

    if(completedTaskCard){

        completedTaskCard.innerHTML=completed;

    }

    if(pendingTaskCard){

        pendingTaskCard.innerHTML=pending;

    }

}

updateStatistics();

// ==============================
// Toast Notification
// ==============================

function showToast(message){

    let toast=document.createElement("div");

    toast.className="toast";

    toast.innerHTML=message;

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("show");

    },100);

    setTimeout(()=>{

        toast.classList.remove("show");

        setTimeout(()=>{

            toast.remove();

        },500);

    },2500);

}

// ==============================
// Enhanced Save Function
// ==============================

const oldSaveTasks=saveTasks;

saveTasks=function(){

    oldSaveTasks();

    updateStatistics();

};

// ==============================
// Enhanced Render Function
// ==============================

const oldRenderTasks=renderTasks;

renderTasks=function(){

    oldRenderTasks();

    updateStatistics();

};

// ==============================
// Overdue Task Checker
// ==============================

function checkOverdueTasks(){

    const today=new Date();

    tasks.forEach(task=>{

        if(task.status!=="Completed"){

            const due=new Date(task.date);

            if(due<today){

                task.status="Overdue";

            }

        }

    });

    localStorage.setItem("tasks",JSON.stringify(tasks));

}

checkOverdueTasks();

// ==============================
// Welcome Message
// ==============================

window.addEventListener("load",()=>{

    showToast("Welcome to Project Management System");

});

// ==============================
// Success Notification
// ==============================

document.addEventListener("click",(e)=>{

    if(e.target.classList.contains("completeBtn")){

        showToast("Task Completed Successfully");

    }

    if(e.target.classList.contains("deleteBtn")){

        showToast("Task Deleted");

    }

});
/*=====================================================
            APP.JS PART 3C
      EDIT • EXPORT • DARK MODE
======================================================*/

// ======================================
// Edit Task
// ======================================

function editTask(index){

    const task = tasks[index];

    const newName = prompt("Edit Task Name", task.name);

    if(newName === null) return;

    const newPriority = prompt(
        "Priority (High / Medium / Low)",
        task.priority
    );

    if(newPriority === null) return;

    const newDate = prompt(
        "Due Date (YYYY-MM-DD)",
        task.date
    );

    if(newDate === null) return;

    tasks[index] = {

        ...task,

        name:newName,

        priority:newPriority,

        date:newDate

    };

    saveTasks();

    renderTasks();

    showToast("Task Updated Successfully");

}

// ======================================
// Update Render Function
// ======================================

const oldRender = renderTasks;

renderTasks = function(){

    if(!taskTable) return;

    taskTable.innerHTML="";

    tasks.forEach((task,index)=>{

        const row=document.createElement("tr");

        row.innerHTML=`

        <td>${task.name}</td>

        <td>${task.priority}</td>

        <td>${task.date}</td>

        <td>${task.status}</td>

        <td>

            <button class="editBtn"
            data-id="${index}">
            Edit
            </button>

            <button class="completeBtn"
            data-id="${index}">
            Complete
            </button>

            <button class="deleteBtn"
            data-id="${index}">
            Delete
            </button>

        </td>

        `;

        taskTable.appendChild(row);

    });

    attachButtons();

    attachEditButtons();

    updateStatistics();

};

// ======================================
// Edit Button Events
// ======================================

function attachEditButtons(){

    const editBtns =
    document.querySelectorAll(".editBtn");

    editBtns.forEach(btn=>{

        btn.onclick=function(){

            editTask(this.dataset.id);

        };

    });

}

// ======================================
// Export Tasks
// ======================================

const exportBtn =
document.getElementById("exportTasks");

if(exportBtn){

exportBtn.addEventListener("click",()=>{

const file =
new Blob(

[JSON.stringify(tasks,null,2)],

{type:"application/json"}

);

const link =
document.createElement("a");

link.href =
URL.createObjectURL(file);

link.download="tasks.json";

link.click();

showToast("Tasks Exported");

});

}

// ======================================
// Dark Mode
// ======================================

const darkBtn =
document.getElementById("darkMode");

if(darkBtn){

darkBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

localStorage.setItem(

"theme",

document.body.classList.contains("dark")

? "dark"

: "light"

);

});

}

const savedTheme =
localStorage.getItem("theme");

if(savedTheme==="dark"){

document.body.classList.add("dark");

}

// ======================================
// Completion Percentage
// ======================================

function completionRate(){

    if(tasks.length===0) return 0;

    const completed =
    tasks.filter(

    t=>t.status==="Completed"

    ).length;

    return Math.round(

    completed/tasks.length*100

    );

}

setInterval(()=>{

    console.log(

    "Completion:",

    completionRate()+"%"

    );

},5000);

// ======================================
// Initialize
// ======================================

renderTasks();

updateStatistics();