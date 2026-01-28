// ^ Write your JavaScript code here



// Active Link on Scroll


const sectionElement = document.querySelectorAll('section');
const navLinkElement = document.querySelectorAll('.nav-links a');
const upButton = document.getElementById('scroll-to-top');

let sectionId;

window.addEventListener("scroll", function() {
    
    for(let i = 0; i < sectionElement.length; i++) {
        if(window.scrollY >= sectionElement[i].offsetTop - 90) {
            sectionId = sectionElement[i].getAttribute("id");
        }
    }

    for(let j = 0; j < navLinkElement.length; j++) {
        if (navLinkElement[j].getAttribute("href") == `#${sectionId}`) {
            navLinkElement[j].classList.add("active");
        } else {
            navLinkElement[j].classList.remove("active");   
        }
    }
    
    localStorage.setItem("activeLink", sectionId);

    if(window.scrollY >= sectionElement[1].offsetTop - 90) {
        upButton.classList.remove('invisible', 'opacity-0');
        upButton.classList.add('visible', 'opacity-100');
    } else {
        upButton.classList.add('invisible', 'opacity-0');
        upButton.classList.remove('visible', 'opacity-100');
    }
});


if(localStorage.getItem("activeLink")) {
    const activeLinkId = localStorage.getItem("activeLink");
    
    
    const targetSection = document.getElementById(activeLinkId);
    if(targetSection) {
        
        window.addEventListener('load', function() {
            window.scrollTo({
                top: targetSection.offsetTop,
                behavior: 'smooth'
            });
        });
    }
    

    for(let j = 0; j < navLinkElement.length; j++) {
        if (navLinkElement[j].getAttribute("href") == `#${activeLinkId}`) {
            navLinkElement[j].classList.add("active");
        }
    }
}


// Dark Mode Toggle
const html = document.querySelector('html');
if (localStorage.getItem("theme")){
    if(localStorage.getItem("theme")=='dark'){
        html.classList.add('dark');
    }else{  
        html.classList.remove('dark');

    }
}


const toggleButton=document.getElementById('theme-toggle-button');

toggleButton.addEventListener("click",function(){
    html.classList.toggle("dark");

    if(html.classList.contains("dark")){
        localStorage.setItem("theme","dark");
    }else{
        localStorage.setItem("theme","light");
    }   
});







// Settings Side Bar Toggle
const settingsButton = document.getElementById('settings-toggle');
const settingsSideBar = document.getElementById('settings-sidebar');
const closingButton = document.getElementById('close-settings');


if (localStorage.getItem("settings-sidebar")) {
    if (localStorage.getItem("settings-sidebar") == 'open') {
        settingsSideBar.classList.remove('translate-x-full');
        settingsButton.style.right = '20rem';
    } else {  
        settingsSideBar.classList.add('translate-x-full');
        settingsButton.style.right = '0rem';    
    }
}


settingsButton.addEventListener("click", function() {
    settingsSideBar.classList.remove('translate-x-full');
    settingsButton.style.right = '20rem';
    localStorage.setItem("settings-sidebar", "open");
});

closingButton.addEventListener("click", function() {
    settingsSideBar.classList.add('translate-x-full');
    settingsButton.style.right = '0rem';
    localStorage.setItem("settings-sidebar", "close");
});

const main = document.getElementById('main-content');
main.addEventListener('click', function(event) {
    if (!(event.target == event.currentTarget)) {
        settingsSideBar.classList.add('translate-x-full');
        settingsButton.style.right = '0rem';
        localStorage.setItem("settings-sidebar", "close");
        

    }   
});









// Font Family Change


const selectedFont= document.querySelectorAll( '.space-y-3 button');
if (localStorage.getItem("fontFamily")) {
    document.body.style.fontFamily = localStorage.getItem("fontFamily");

    for (let n = 0; n < selectedFont.length; n++) {
        const fontValue = selectedFont[n].getAttribute("data-font");    
        if (fontValue == localStorage.getItem("fontFamily")) {
            selectedFont[n].classList.add("active", 'border-primary', 'bg-slate-50', 'dark:bg-slate-800');
            selectedFont[n].classList.remove('border-slate-200', 'dark:border-slate-700');
        }
}

}



for(let k=0;k<selectedFont.length;k++){
    selectedFont[k].addEventListener("click",function(){
       
        const fontValue=selectedFont[k].getAttribute("data-font");
        document.body.style.fontFamily=fontValue;
        selectedFont[k].classList.add("active" ,'border-primary','bg-slate-50','dark:bg-slate-800');
        selectedFont[k].classList.remove('border-slate-200','dark:border-slate-700');
        
        localStorage.setItem("fontFamily",fontValue);

        for(let m=0;m<selectedFont.length;m++){
            if(m!=k){
                selectedFont[m].classList.remove("active" ,'border-primary','bg-slate-50','dark:bg-slate-800');
                selectedFont[k].classList.add('border-slate-200','dark:border-slate-700');
            
            }
        }
    });
}


// Theme Color Change

const selectedColor=document.querySelectorAll('#theme-colors-grid button');



for(let k=0;k<selectedColor.length;k++){
    selectedColor[k].addEventListener("click",function(){
       
        const colorValue=selectedColor[k].getAttribute("data-primary");
        const colorValueSecondary=selectedColor[k].getAttribute("data-secondary");

        document.documentElement.style.setProperty('--color-primary', colorValue);
        document.documentElement.style.setProperty('--color-secondary', colorValueSecondary);
        selectedColor[k].classList.add("ring-2" ,'ring-primary','ring-offset-2','ring-offset-white','dark:ring-offset-slate-900');
        
        
        localStorage.setItem("Color",colorValue);
        localStorage.setItem("Color-secondary",colorValueSecondary);


        for(let m=0;m<selectedColor.length;m++){
            if(m!=k){
                selectedColor[m].classList.remove("ring-2" ,'ring-primary','ring-offset-2','ring-offset-white','dark:ring-offset-slate-900');
                
            }
        }
    });
}



if (localStorage.getItem("Color")&& localStorage.getItem("Color-secondary")) {
    document.documentElement.style.setProperty('--color-primary', localStorage.getItem("Color"));
    document.documentElement.style.setProperty('--color-secondary', localStorage.getItem("Color-secondary"));

    for (let n = 0; n < selectedColor.length; n++) {
        const colorValue = selectedColor[n].getAttribute("data-primary");
        const colorValueSecondary = selectedColor[n].getAttribute("data-secondary");
        if (colorValue == localStorage.getItem("Color") && colorValueSecondary == localStorage.getItem("Color-secondary")) {
            selectedColor[n].classList.add("ring-2" ,'ring-primary','ring-offset-2','ring-offset-white','dark:ring-offset-slate-900');
        }       
  }
}






// reset button

const resetButton=document.getElementById('reset-settings');
resetButton.addEventListener("click",function(){
    
     
     
    settingsSideBar.classList.add('translate-x-full');
    settingsButton.style.right = '0rem';
    localStorage.setItem("settings-sidebar", "close");
    document.documentElement.style.setProperty('--color-primary', '#6366f1');
    document.documentElement.style.setProperty('--color-secondary', '#8b5cf6');

    for (let n = 0; n < selectedColor.length; n++) {
        const colorValue = selectedColor[n].getAttribute("data-primary");
        const colorValueSecondary = selectedColor[n].getAttribute("data-secondary");
        if (colorValue == localStorage.getItem("Color") && colorValueSecondary == localStorage.getItem("Color-secondary")) {
            selectedColor[n].classList.remove("ring-2" ,'ring-primary','ring-offset-2','ring-offset-white','dark:ring-offset-slate-900');
        }       
  }

    document.body.style.fontFamily="tajawal";

    for (let n = 0; n < selectedFont.length; n++) {
        const fontValue = selectedFont[n].getAttribute("data-font");    
        if (fontValue == localStorage.getItem("fontFamily")) {
            selectedFont[n].classList.remove("active", 'border-primary', 'bg-slate-50', 'dark:bg-slate-800');
            selectedFont[n].classList.add('border-slate-200', 'dark:border-slate-700');
        }


}
    localStorage.setItem("Color","#6366f1");
    localStorage.setItem("Color-secondary","#8b5cf6");
    localStorage.setItem("fontFamily","tajawal");
    
    document.body.style.fontFamily=localStorage.getItem("fontFamily");
     document.body.style.fontFamily="tajawal";
    selectedColor[0].classList.add("ring-2" ,'ring-primary','ring-offset-2','ring-offset-white','dark:ring-offset-slate-900');
    selectedFont[1].classList.add("active", 'border-primary', 'bg-slate-50', 'dark:bg-slate-800');
 selectedFont[1].classList.remove('border-slate-200', 'dark:border-slate-700');
}
 );


if (localStorage.getItem("Color")&& localStorage.getItem("Color-secondary")) {
   
    for (let n = 0; n < selectedColor.length; n++) {
        const colorValue = selectedColor[n].getAttribute("data-primary");
        const colorValueSecondary = selectedColor[n].getAttribute("data-secondary");
        if (colorValue == localStorage.getItem("Color") && colorValueSecondary == localStorage.getItem("Color-secondary")) {
            selectedColor[n].classList.add("ring-2" ,'ring-primary','ring-offset-2','ring-offset-white','dark:ring-offset-slate-900');
        }       
  }
}if (localStorage.getItem("fontFamily")) {
    

    for (let n = 0; n < selectedFont.length; n++) {
        const fontValue = selectedFont[n].getAttribute("data-font");    
        if (fontValue == localStorage.getItem("fontFamily")) {
            selectedFont[n].classList.add("active", 'border-primary', 'bg-slate-50', 'dark:bg-slate-800');
            selectedFont[n].classList.remove('border-slate-200', 'dark:border-slate-700');
        }
}

}



// up button


upButton.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}); 






// nav and tabs 

const navAndTabs=document.querySelectorAll('.portfolio-filter');
const portfolioItems=document.querySelectorAll('.portfolio-item');


for(let i=0;i<navAndTabs.length;i++){

navAndTabs[i].addEventListener("click",function(){
    navAndTabs[i].classList.add("active" ,"bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "shadow-primary/50");
    navAndTabs[i].classList.remove("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700");
    
    if(navAndTabs[i].getAttribute("data-filter")=="app"){
        for(let j=0;j<portfolioItems.length;j++){
            if(portfolioItems[j].getAttribute("data-category")=="app"){
                portfolioItems[j].style.display="block";
            }else{
                portfolioItems[j].style.display="none"; 
            }
        }
    }else if(navAndTabs[i].getAttribute("data-filter")=="web"){
        for(let j=0;j<portfolioItems.length;j++){
            if(portfolioItems[j].getAttribute("data-category")=="web"){
                portfolioItems[j].style.display="block";
            }else{
                portfolioItems[j].style.display="none"; 
            }
        }
    }else if(navAndTabs[i].getAttribute("data-filter")=="design"){
        for(let j=0;j<portfolioItems.length;j++){
            if(portfolioItems[j].getAttribute("data-category")=="design"){  
                portfolioItems[j].style.display="block";
            }else{
                portfolioItems[j].style.display="none"; 
            }
        }
    }else if(navAndTabs[i].getAttribute("data-filter")=="ecommerce"){
        for(let j=0;j<portfolioItems.length;j++){
            if(portfolioItems[j].getAttribute("data-category")=="ecommerce"){  
                portfolioItems[j].style.display="block";
            }else{
                portfolioItems[j].style.display="none"; 
            }
        }
    }else{
        for(let j=0;j<portfolioItems.length;j++){
                portfolioItems[j].style.display="block";
        }
    }



    for(let m=0;m<navAndTabs.length;m++){
            if(m!=i){

                navAndTabs[m].classList.remove("active" ,"bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "shadow-primary/50");
               navAndTabs[m].classList.add("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700");

            }
        }


 });
}





// slider 



const card=document.querySelector('.testimonial-card');
const prevButton=document.getElementById('prev-testimonial');
const nextButton=document.getElementById('next-testimonial');
const testimonialContainer=document.getElementById('testimonials-carousel');
const carouselIndicators=document.querySelectorAll('.carousel-indicator');
function cardwidth(){
    cardWidth=card.offsetWidth;
    return cardWidth;
}
let currentIndex=0;
nextButton.addEventListener("click",function(){
    currentIndex++;
  if(currentIndex>3){
    currentIndex=0;
  }
    testimonialContainer.style.transform=`translateX(${cardwidth()*currentIndex}px)`;
    carouselIndicatorUpdate(currentIndex);

});


prevButton.addEventListener("click",function(){
    currentIndex--;
  if(currentIndex<0){
    currentIndex=3;
  }
    testimonialContainer.style.transform=`translateX(${cardwidth()*currentIndex}px)`;
    carouselIndicatorUpdate(currentIndex);
});



function carouselIndicatorUpdate(index){
    carouselIndicators[index].classList.add("active","bg-accent","scale-125");
    carouselIndicators[index].classList.remove("bg-slate-300","dark:bg-slate-600");
    for(let i=0;i<carouselIndicators.length;i++){
        if(i!=index){
            carouselIndicators[i].classList.remove("active","bg-accent","scale-125");
            carouselIndicators[i].classList.add("bg-slate-300","dark:bg-slate-600");
        }
    }
}


for(var i=0;i<carouselIndicators.length;i++){
    carouselIndicators[i].addEventListener("click",function(){
        var index=this.getAttribute("data-index"); 
    
    testimonialContainer.style.transform=`translateX(${cardwidth()*index}px)`;
    carouselIndicatorUpdate(index);
    });

}
