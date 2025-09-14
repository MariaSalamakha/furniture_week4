const items = document.querySelectorAll ('.item');

items.forEach (item=> {
    item.addEventListener ('mouseover', ()=> {
        removeFocus ();
        item.classList.add ('selected');
    })
})

function removeFocus() {
    items.forEach (item=> {
        item.classList.remove ('selected');
    })
}
gsap.from(".main", {opacity:0, x: 300, ease: "elastic", duration: 4, delay: 1})