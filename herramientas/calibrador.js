const svg = document.getElementById("svg");

const point = document.getElementById("point");

const canvas = document.getElementById("canvas");

const xText = document.getElementById("x");

const yText = document.getElementById("y");

const mujerBtn = document.getElementById("mujerBtn");

const hombreBtn = document.getElementById("hombreBtn");

let dragging = false;

mujerBtn.onclick=()=>{

    svg.src="../assets/svg/mujer.svg";

}

hombreBtn.onclick=()=>{

    svg.src="../assets/svg/hombre.svg";

}

point.addEventListener("mousedown",()=>{

    dragging=true;

    point.style.cursor="grabbing";

});

document.addEventListener("mouseup",()=>{

    dragging=false;

    point.style.cursor="grab";

});

document.addEventListener("mousemove",(e)=>{

    if(!dragging) return;

    const rect=canvas.getBoundingClientRect();

    let x=e.clientX-rect.left;

    let y=e.clientY-rect.top;

    x=Math.max(0,Math.min(rect.width,x));

    y=Math.max(0,Math.min(rect.height,y));

    point.style.left=x+"px";

    point.style.top=y+"px";

    const xp=((x/rect.width)*100).toFixed(1);

    const yp=((y/rect.height)*100).toFixed(1);

    xText.textContent=xp;

    yText.textContent=yp;

});