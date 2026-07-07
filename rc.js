window.addEventListener("contextmenu",(e) => {
    e.preventDefault();
    let ul = document.createElement("ul");
    ul.innerHTML = `
        <li class="li-1">number1</li>
        <li class="li-1">number2</li>
        <li class="li-1">number3</li>
    `
    ul.className = "ul-1";
    ul.style.position = "absolute";
    ul.style.left = e.clientX + "px";
    ul.style.top = e.clientY + "px";


    document.querySelector("body").appendChild(ul);
    ul.addEventListener("click" , (e) => {
        e.stopPropagation();
    })
    document.addEventListener("contextmenu",() => {
    const ul = document.querySelector(".ul-1");
    ul.outerHTML = "";
})
})



document.addEventListener("click",() => {
    const ul = document.querySelector(".ul-1");
    ul.outerHTML = "";
})
