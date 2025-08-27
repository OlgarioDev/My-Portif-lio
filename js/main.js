
const toggleShowSidebar = () => {
  const sidebarContainer = document.querySelector("#sidebar-container");
  sidebarContainer.classList.toggle("show");
  document.body.classList.toggle("show");
  if (sidebarContainer.classList.contains("show"))
    document.body.style.overflow = "hidden";
  else document.body.style.overflow = "";
};






document
  .querySelector(".sidebar-opener")
  .addEventListener("click", toggleShowSidebar);

document
  .querySelector(".sidebar-closer")
  .addEventListener("click", toggleShowSidebar);

  // verificar se está na Viewport


  const isInViewport = (element) => {
    const rect = element.getBoundingClientRect();
    return (
        rect.top < window.innerHeight &&
        rect.bottom > 0
    );

    
};

const slideInContainers = document.querySelectorAll(".slide-in-container");
const fadeInContainers = document.querySelectorAll(".fade-in-container");

const runAnimations = () => {
    slideInContainers.forEach(container => {
        const childrens = Array.from(container.children);
        childrens.forEach((child) => {
            if (isInViewport(child)) {
                
                child.classList.add("show");
            } else {
                child.classList.remove("show");
            }
        });
    });

    fadeInContainers.forEach(container => {
        const childrens = Array.from(container.children);
        childrens.forEach((child) => {
            if (isInViewport(child)) {
                
                child.classList.add("show");
            } else {
                child.classList.remove("show");
            }
        });
    });
};

// Mostrar Menu em telas pequenas

document.querySelector(".menu-trigger").addEventListener(
    "click",() =>{
        document.querySelector("nav").classList.toggle("show");
    }
);

$(document).ready(function(){
    $("a").on("click", function (e){
        
        if(this.hash !== ""){
            e.preventDefault()
            const hash = this.hash;
            $("html, body").animate(
                {
                scrollTop: $(hash).offset().top, 
                },

                800,
                 function(){
                    window.location.hash = hash;
                 }

                 
            
        );
        }
    });
});

window.addEventListener("resize", runAnimations);
window.addEventListener("scroll", runAnimations);
window.addEventListener("load", runAnimations);





  /*

const isInViewportFull = (element) => {
    return true
}

const slideInContainers = document.querySelectorAll(".slide-in-container");

const runAnimations = () => {
    
slideInContainers.forEach(container =>{
    const childrens = Array.from(container.children)
    childrens.forEach((children) =>{
        if(isInViewport(children)){
            children.classList.add("show");

        }else{
            children.classList.remove("show")
        }
    });
});
};


// evento para causar animação

window.addEventListener("resize", runAnimations);
window.addEventListener("scroll", runAnimations);
window.addEventListener("load", runAnimations);


 */
