function addTask() {
    //input sai value
    let task = document.getElementById("taskInput").value;

    //createElement  -> li
    let listItem = document.createElement("li");

    //task show
    listItem.innerText = task;

    //list mai add karna hai / li ko ul k andar dalna hai 
    let list = document.getElementById("taskList");

    // .appendChild()
    list.appendChild(listItem);

    // createElement -> delete button
    let delButton = document.createElement("button");

    delButton.innerText = "Delete";

    delButton.onclick = function () {
        listItem.remove();
    }

    listItem.appendChild(delButton);
}

