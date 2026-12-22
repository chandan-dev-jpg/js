// console.log("hello")
const randomColor = function () {
    const hex = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += hex[Math.floor(Math.random() * 16)];

    }
    return color;
}
let ItervalId;
const startChangingcolor = function () {
    // console.log("hello")
    if(!ItervalId)
    {

        ItervalId=setInterval(changeBgColor, 1000)
        function changeBgColor() {
            // console.log("hello")
            document.body.style.backgroundColor = randomColor();
        }
    }
}
const stopChangingcolor = function () { 
    clearInterval(ItervalId)
    ItervalId=null;
}

document.querySelector('#start').addEventListener('click', startChangingcolor);
document.querySelector('#stop').addEventListener('click', stopChangingcolor);

