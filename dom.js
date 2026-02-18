//to select the element from HTML we are using document.queryselector
//Input field is used for the typing the task by user
//button is used to add task
let input = document.querySelector("#taskInput");
let button = document.querySelector("#addBtn");
let list = document.querySelector("#taskList");


//addEventListener is used for the function when the button is clicked, It works by clicking the button only
button.addEventListener("click", function () {

    //.value retrieves the text entered in the input field    
    let taskValue = input.value;

    //trim() is used to remove the extra spaces
    if (taskValue.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    //createElement is used to create a new <li> element   
    let li = document.createElement("li");

    //innertext sets the task text inside the <li> element 
    li.innerText = taskValue;

    //It helps to add inline styling to the task
    li.style.backgroundColor = "#d4edda";
    li.style.padding = "8px";
    li.style.borderRadius = "5px";  
    li.setAttribute("class", "task-item");

    //It is used to add a new element at the end
    list.append(li);

    //When we click on the task , it gets removed
    //remove() deletes the element from the DOM
    li.addEventListener("click", function () {
        li.remove();
    });   
    input.value = "";
});