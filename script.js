var taskInput = document.querySelector('#task-input')
var btnAction = document.querySelector('#btn-action')
var taskList = document.querySelector('#task-list')

let tasks=[]

let emptyLi = document.createElement('li')
let emptyP= document.createElement('p')
emptyP.innerHTML = "No task available."
emptyP.style.fontStyle = 'italic'
emptyP.style.color= 'silver'

emptyLi.append(emptyP)

taskList.append(emptyLi)

function deleteTask(idx){
  tasks = tasks.filter((t,index)=> index != idx)
  transformArray()
}

function transformArray(){
  taskList.innerHTML = ""

  if(tasks.length === 0){
    // show empty message again
    taskList.append(emptyLi)
    return
  }

  tasks.map((task,idx)=>{
    let liEle = document.createElement('li')

    let fieldDiv = document.createElement('div')
    fieldDiv.classList.add('field')

    let checkIcon = document.createElement('i')
    checkIcon.classList.add('ri-checkbox-blank-circle-line')

    checkIcon.addEventListener('click',()=>{
      checkIcon.setAttribute('class','ri-checkbox-circle-line')
    })

    let taskPara = document.createElement('p')
    taskPara.innerHTML = task

    fieldDiv.append(checkIcon)
    fieldDiv.append(taskPara)

    liEle.append(fieldDiv)

    let closeIcon = document.createElement('i')
    closeIcon.classList.add('ri-close-line')

    
    closeIcon.addEventListener('click',()=>{
      deleteTask(idx)
    })

    liEle.append(closeIcon)

    taskList.append(liEle)
  })
}

btnAction.addEventListener('click',()=>{
  if(taskInput.value === ''){
    alert('Enter your task !!')  
    return 
  }
  tasks.push(taskInput.value)
  transformArray()
  taskInput.value=""
})