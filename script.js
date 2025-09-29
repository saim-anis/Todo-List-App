function addTask()  {
    let todoData = document.getElementById("todo-input")
    let todoValue = todoData.value
    // alert(todoValue)

    if (todoValue.trim() === ""){
        alert("Please Write a Task")
        return;
    }

    // add class using js
    let listItem = document.createElement("li")
    let list = document.createTextNode(todoValue)
    listItem.appendChild(list)
    console.log(listItem)

    var todoListData = document.getElementById("todo-list")
    todoListData.appendChild(listItem)

    // reset after Task add
    todoData.value = ""
    
     
// delete button 

let deletebtn = document.createElement("button")
let deleteText = document.createTextNode("Delete" )
deletebtn.appendChild(deleteText)
console.log(deletebtn)



listItem.appendChild(deletebtn)

deletebtn.addEventListener("click", () => {
    listItem.remove();
});
deletebtn.setAttribute("class","DeleteButton")


 // Edit button
    let editbtn = document.createElement("button");
    let editText = document.createTextNode("Edit");
    editbtn.appendChild(editText);
    listItem.appendChild(editbtn);

    editbtn.addEventListener("click", () => {
        let newValue = prompt("Enter new value:", todoValue);
        if (newValue !== null && newValue.trim() !== "") {
            list.textContent = newValue;
        }
    });

    editbtn.setAttribute("class", "EditButton");



}

// deleteAll button
let deleteAll = document.getElementById("deleteAll");

deleteAll.addEventListener("click", () => {
    let todoListData = document.getElementById("todo-list");
    todoListData.innerHTML = "";
});

// deleteAll button