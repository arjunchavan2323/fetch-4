const cl=console.log;
const todocontainer=document.getElementById("todocontainer")
const todoform=document.getElementById("todoform")
const titlecontrol=document.getElementById("title")
const completedcontrol=document.getElementById("completed")
const userIdcontrol=document.getElementById("userId")
const submitbtn=document.getElementById("submitbtn")
const updatebtn=document.getElementById("updatebtn")
const spinner=document.getElementById("spinner")





let base_url=`https://jsonplaceholder.typicode.com`

let todo_url=`${base_url}/todos`;

function feachtodo(){
    spinner.classList.remove('d-none')
    fetch(todo_url, {
        method:'GET',
        body:null,
        headers:{
            'content-type':'Application/json',
            'auth':
            'token form localstprage'
        }
    })
    .then(res => {
        if(res.ok){
            return res.json()
        }
    })
    .then(data => {
        cl(data)
        createcard(data)
          spinner.classList.add('d-none')
    })
    .catch(err => {
        cl(err)
    })
}

feachtodo()


function createcard(arr){
    let result=''
    for(let i=arr.length-1; i >=0; i--){
        result+=
        `
          <div class="col-md-4 mb-3" id="${arr[i].id}">
            <div class="card h-100">
                <div class="card-header">
                    <h6>${arr[i].title}</h6>
                </div>
                <div class="card-body">
                    <p>${arr[i].completed}</p>
                </div>
                <div class="card-footer d-flex justify-content-between">
                    <button onclick="editbtn(this)" class="btn btn-primary">edit</button>
                    <button onclick="removebtn(this)" class="btn btn-danger">delete</button>
                </div>
            </div>
        </div>

        `
    }
    todocontainer.innerHTML=result
}

function todosumbmit(eve){
      spinner.classList.remove('d-none')
    eve.preventDefault()
    let todoobj={
        title:titlecontrol.value,
        completed:completedcontrol.value,
        userId:userIdcontrol.value
    }
    cl(todoobj)
    fetch(todo_url, {
        method:'POST',
        body:JSON.stringify(todoobj),
        headers:{
            'content-type':'application/json',
            'auth':'Token form localstorage'
        }
    })
    .then(res => {
        return res.json()
    })
    .then(data => {
        cl(data)
          spinner.classList.add('d-none')
        todoform.reset()
        let col=document.createElement('div')
        col.className='col-md-4';
        col.id=data.id;
        col.innerHTML=
        `
         <div class="card h-100">
                <div class="card-header">
                    <h6>${todoobj.title}</h6>
                </div>
                <div class="card-body">
                    <p>${todoobj.completed}</p>
                </div>
                <div class="card-footer d-flex justify-content-between">
                    <button onclick="editbtn(this)" class="btn btn-primary">edit</button>
                    <button onclick="removebtn(this)" class="btn btn-danger">delete</button>
                </div>
            </div>

        `
        todocontainer.prepend(col)
    })
    .catch(err => {
        cl(err)
    })
}



function editbtn(ele){
cl(ele)
  spinner.classList.remove('d-none')
let edit_id=ele.closest('.col-md-4').id;
localStorage.setItem("edit_id", edit_id)
let edit_url=`${base_url}/todos/${edit_id}`
fetch(edit_url, {
    method:'GET',
    body:null,
    headers:{
        'content-type':'application/json',
        'auth':'token form local storage'
    }
})
.then(res => {
    return res.json()
})

.then(data => {
      spinner.classList.add('d-none')
   titlecontrol.value=data.title,
   completedcontrol.value=data.completed,
   userIdcontrol.value=data.userId;
   updatebtn.classList.remove('d-none')
   submitbtn.classList.add('d-none')

   

})
.catch(err => {
    cl(err)
})
}

function onupdatebtn(eve){
      spinner.classList.remove('d-none')
    cl(eve)
    let update_id=localStorage.getItem("edit_id")
    let update_url=`${base_url}/todos/${update_id}`
    let updateobj={
        title:titlecontrol.value,
        completed:completedcontrol.value,
        userId:userIdcontrol.value,
        id:update_id

    }
    fetch(update_url, {
        method:'PATCH',
        body:JSON.stringify(updateobj),
        headers:{
            'content-type':'application/json',
            'auth':'token form local storage'
        }
    })

    .then(res => {
        cl(res)
        return res.json()
    })

    .then(data => {
    let col=document.getElementById(data.id)
    col.querySelector('.card-header h6').innerText=data.title,
    col.querySelector('.card-body p').innerText=data.completed
     updatebtn.classList.add('d-none')
   submitbtn.classList.remove('d-none')
   todoform.reset()
     spinner.classList.add('d-none')

    })



}



    function removebtn(ele){


  let delet_id=ele.closest('.col-md-4').id
    let delete_url=`${base_url}/todos/${delet_id}`
    fetch(delete_url, {
        method:'DELETE',
        body:null,
        headers:{
            'content-type':'application/json',
            'auth':'token form local storage'
        }
    })
    .then(res => {
        return res.json()
    })
    .then(data => {
       
        Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
 
}).then((result) => {
  if (result.isConfirmed) {
     ele.closest('.col-md-4').remove()
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
})
    })
    .catch(err => {
        cl(err)
    })
    }









todoform.addEventListener("submit", todosumbmit)
updatebtn.addEventListener("click", onupdatebtn)