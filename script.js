const input=document.querySelector("#inputvalue");
const btn=document.querySelector("#btn");
const list=document.querySelector("#listul");

function getData(){
    let task=input.value;
    if(task.trim()===""){
        alert("please enter task");
        return;
    }
    if(task.length<3){
     alert("task should have more then 3 letters");
     return;
    }
    
    let li=document.createElement("li");
    li.innerText=task;

    li.addEventListener("click",()=>{
        li.style.textDecoration="line-through"
        li.style.color="gray"
    })

    const delBtn=document.createElement("button");
    delBtn.innerText="❌"
    delBtn.classList.add("del")
    
    delBtn.addEventListener("click",()=>{
        li.remove();
    })
    li.appendChild(delBtn)
    list.appendChild(li);

    const livalue=input.value;
    localStorage.setItem("inpu value",livalue)
}
window.addEventListener("keydown",(e)=>{
    if(e.key==="Enter"){
        btn.click();
    }
})



btn.addEventListener("click",(getData))