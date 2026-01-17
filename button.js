const button = document.querySelector("#btn");
const card = document.querySelector(".card");
const statusText = document.querySelector("#status");

button.addEventListener("click", function(){
    card.classList.toggle("active");

    if (card.classList.contains("active")){
        statusText.innerText = "ON";
    }
    else{
        statusText.innerText = "OFF";
    }
});