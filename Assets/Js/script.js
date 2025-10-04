const btnMenu = document.getElementById("btnMenu");
const Menu = document.getElementById("Menu");

btnMenu.addEventListener("click", function(){
    if(Menu.classList.contains("no-display")) {
        Menu.classList.remove("no-display")
        Menu.classList.add("display-flex")
    }
    else{
        Menu.classList.remove("display-flex")
        Menu.classList.add("no-display")
    }    
});

window.addEventListener("click", function(event){
    if(event.target.matches("#btnMenu")){
        console.log("Clicou no botão");
    }
    else{
        console.log("Não clicou no botão");
        Menu.classList.remove("display-flex")
        Menu.classList.add("no-display")
    }
})
