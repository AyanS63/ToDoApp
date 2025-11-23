let input = document.getElementById('input');
let ul = document.getElementById('ul');

function addTodo() {

    let inputValue = input.value;

    if (inputValue == "") {
        alert("Empty value not allowed")
    } else {
        let li = document.createElement('li');
        let liValue = document.createTextNode(inputValue);
        li.appendChild(liValue);

        let div = document.createElement('div');

        let deleteIcon = document.createElement('i');
        deleteIcon.setAttribute('class', 'fa-solid fa-trash');
        deleteIcon.setAttribute('onClick', 'deleteItem(this)')

        let editIcon = document.createElement('i');
        editIcon.setAttribute('class', 'fa-solid fa-pen-to-square')
        editIcon.setAttribute('onClick', 'editItem(this)');

        div.appendChild(deleteIcon);
        div.appendChild(editIcon);
        li.appendChild(div);
        ul.appendChild(li);

        input.value = "";

        console.log(li);

    }
}


function deleteAll(){
    let deleteConfirm = prompt("Are you sure, type Yes","No")
        if (deleteConfirm == "Yes"){
            ul.innerHTML = ""  
    }
}


function deleteItem(e) {
    console.log(e.parentNode.parentNode);
    e.parentNode.parentNode.remove();
}

function editItem(e) {
    console.log(e.parentNode.parentNode.firstChild);

    let updatedValue = prompt("Enter Updated Value", e.parentNode.parentNode.firstChild.nodeValue);

    if (updatedValue == "") {
        alert("Empty value not allowed")
    } else {
        e.parentNode.parentNode.firstChild.nodeValue = updatedValue;
    }

}