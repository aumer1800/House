let menu = document.getElementById('menu-toggle');
let close = document.getElementById('menu-close');
let navbar_list = document.querySelector('.navbar-list')

menu.addEventListener('click', () => {
    navbar_list.style.transform = 'translateX(0)';
    navbar_list.style.transition = 'transform 1s ease';

});
close.addEventListener('click', () => {
    navbar_list.style.transform = 'translateX(100%)';
    navbar_list.style.transition = 'transform 1s ease';
});

/*another for outside navbar list */
let category=document.querySelector('.Categories')
let cross=document.querySelector('.bi-x-circle')
let outside=document.querySelector('.list-items')
category.addEventListener('click',()=>{
    outside.style.transform = 'translateX(0)';
    outside.style.transition = 'transform 1s ease';
})
cross.addEventListener('click',()=>{
outside.style.transform = 'translateX(-200%)';
outside.style.transition = 'transform 1s ease';
})
