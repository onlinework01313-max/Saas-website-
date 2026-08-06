const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        darkBtn.innerHTML="☀️ Light Mode";
    }else{
        darkBtn.innerHTML="🌙 Dark Mode";
    }
});

const buttons = document.querySelectorAll("button");

buttons.forEach(btn=>{
    if(btn.id !== "darkBtn"){
        btn.addEventListener("click",()=>{
            alert("Thank you for choosing TechFlow!");
        });
    }
});