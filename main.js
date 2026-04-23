
let navlinks =document.querySelectorAll(".links a");
     
      navlinks.forEach(links =>{
        links.onclick =() =>{
            links.classList.remove("active");
        }

      });


let links =document.querySelector(".links");
let hamburger =document.querySelector(".hamburger");
  

    hamburger.onclick=() =>{
        links.classList.toggle("active")
    };

    let darkBtn = document.getElementById("darkToggle");

darkBtn.onclick = () => {
    document.body.classList.toggle("dark");

    // icon change
    if(document.body.classList.contains("dark")){
        darkBtn.innerHTML = "☀️";
    } else {
        darkBtn.innerHTML = "🌙";
    }
};
















































    let form = document.getElementById("contact-form");

form.addEventListener("submit", function(e){
    e.preventDefault();

    alert("Thanks! Your message has been sent 🚀");

    form.reset();
});



let link = document.querySelectorAll(".project-card a");

links.forEach(link => {
    link.addEventListener("click", () => {
        console.log("Project opened 🚀");
    });
});
    