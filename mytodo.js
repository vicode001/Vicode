const input = document.querySelector('#placeholder')
const deleteb = document.querySelector('#deletebu')
const ultag = document.querySelector('#ul')
const button = document.querySelector('#add')
const mydate = document.querySelector('#date')

window.addEventListener('load', loadmytodo )



function add() {

  
if (input.value && mydate.value) {
    
    const li = document.createElement('li')
   li.innerText = `${input.value}          - ${mydate.value} `
   li.style.fontSize = '22px'
    li.style.fontWeight = 'bold'
   li.style.alignItems = 'Center'
   li.style.listStyle = 'none'

   li.classList.add('box')
   
   ultag.appendChild(li)
   saveTodo(input.value, mydate.value)
   input.value = '';
   mydate.value = '';
  button.addEventListener('click',add)
}

}
 


function saveTodo(task, date) {
    let todolist = JSON.parse(localStorage.getItem('todolist')) || [] 
    todolist.push({task,date});
    localStorage.setItem('todolist', JSON.stringify(todolist))
}
function loadmytodo() {
    let todolist = JSON.parse(localStorage.getItem('todolist')) || [];
    todolist.forEach(todo => {
        const li = document.createElement('li');
        li.innerText = `${todo.task} - ${todo.date}`
           li.style.fontSize = '22px'
    li.style.fontWeight = 'bold'
      
   ultag.appendChild(li)
    })
}


deleteit ()

function deleteit () {
deleteb.addEventListener('click', ()=>  {
    localStorage.removeItem('todolist');
    ultag.innerHTML = '';
})
}





 