const accordionHeaders = document.querySelectorAll(".acc-head");
const accordionContents = document.querySelectorAll(".accordion-content");

function opensidebar() {
    document.getElementById("sidebar").classList.add("open");
}

function closesidebar() {
    document.getElementById("sidebar").classList.remove("open");
}
let lightmode = localStorage.getItem('lightmode');
const themechange = document.getElementById("theme-change");

const enableLightMode = () => {
    document.body.classList.add('lightmode');
    localStorage.setItem('lightmode', 'active');
}

const disableLightMode = () => {
    document.body.classList.remove('lightmode');
    localStorage.setItem('lightmode', null);
}
if (lightmode === "active") enableLightMode();
    

themechange.addEventListener("click", () => {
    lightmode = localStorage.getItem('lightmode');
    lightmode !== "active" ? enableLightMode() : disableLightMode();
})

accordionHeaders.forEach((header) => {
    header.addEventListener("click", () => {
        const accordionItem = header.parentElement;
        const accordionContent = accordionItem.querySelector(".accordion-content");

        accordionContents.forEach((content) => {
            if (content !== accordionContent){
                content.classList.remove("active");
                content.style.maxHeight = "0px";
                content.style.maxHeight = "0";
            }
        });
        accordionContent.classList.toggle("active");

        if (accordionContent.classList.contains("active")) {
            accordionContent.style.maxHeight = accordionContent.scrollHeight + "px";
        } else{
            accordionContent.style.maxHeight = "0px";
            accordionContent.style.maxHeight = "0";
        }
    });
});