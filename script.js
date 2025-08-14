const a=document.querySelector('#counter');
let b=document.querySelector('#btn1');
b.addEventListener('click',()=> {
    let d=parseInt(a.innerText)
    d=d-1;
    a.innerText=d
} 
)
let b1=document.querySelector('#btn2');
b1.addEventListener('click',()=> {
    let d=parseInt(a.innerText)
    d=d+1;
    a.innerText=d
} 
)