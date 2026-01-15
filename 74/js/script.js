let textInput = document.getElementById("textInput");
let addButton = document.getElementById("addButton");
let list = document.getElementById("list");

function pushbtn(){
    let text = textInput.value;
    let ptag = document.createElement("p");
    ptag.textContent = text;
    ptag.addEventListener("click", function(){
    ptag.classList.toggle("selected");
    });

    list.appendChild(ptag);

    let texts = JSON.parse(localStorage.getItem("texts")) || [];
    texts.push(text);
    localStorage.setItem("texts", JSON.stringify(texts));

    textInput.value = "";
    addButton.disabled = true
}

function outputtext(){
    let txt = textInput.value;
    if(txt == ""){
        addButton.disabled = true;
    }else{
        addButton.disabled = false;
    }
}

function deleteSelected(){
    let selectedItems = document.querySelectorAll(".selected");
    let texts = JSON.parse(localStorage.getItem("texts")) || [];
    selectedItems.forEach(function(item){
        let text = item.textContent;
        texts = texts.filter(t => t !== text);
        item.remove();
    });
    localStorage.setItem("texts", JSON.stringify(texts));
}

window.onload = function(){
    let texts = JSON.parse(localStorage.getItem("texts")) || [];

    texts.forEach(function(text){
        let ptag = document.createElement("p");
        ptag.textContent = text;

        ptag.addEventListener("click", function(){
            ptag.classList.toggle("selected");
        });

        list.appendChild(ptag);
    });
};
