let tasks=[];
const taskinput = document.getElementById('Taskinput');
const Addbtn = document.getElementById('addbtn');
const taskList = document.getElementById('tasklist');
const togglebtn = document.getElementById('togglebtn');
const clearbtn = document.getElementById('clearall');

clearbtn.addEventListener('click',()=>{
    tasks=[];
    taskList.innerHTML="";
    renderTasks();
})

togglebtn.addEventListener('click',()=>{
    const body = document.body;
    body.classList.toggle('dark');
    togglebtn.textContent=body.classList.contains('dark')?"Light":"Dark";
    togglebtn.classList.toggle('light');
})

Addbtn.addEventListener('click',()=>{
    const tasktext = taskinput.value;
    if(tasktext!==""){
        tasks.push({text:tasktext,completed:false});
        taskinput.value="";
        renderTasks();
    }
})

function renderTasks(){
    taskList.innerHTML="";
    tasks.forEach((task,index)=>{
        const li = document.createElement('li');
        if(task.completed){
            li.classList.add('completed');
        }else{
            li.classList.remove('completed');
        }
        li.textContent=task.text;

        const action = document.createElement('div');
        action.classList.add('action');

        const delbtn = document.createElement('button');
        delbtn.textContent="Delete";
        delbtn.addEventListener('click',()=>{
            tasks.splice(index,1);
            renderTasks();
        })

        const completed = document.createElement('button');
        completed.textContent=task.completed? "Undo":"Completed";
        completed.addEventListener('click',()=>{
            task.completed=!task.completed;
            renderTasks();
        })
        action.appendChild(delbtn);
        action.appendChild(completed);
        li.appendChild(action);
        taskList.appendChild(li);
    })
}

taskinput.addEventListener('keypress',(e)=>{
    if(e.key==="Enter"){
        Addbtn.click();
    }
})