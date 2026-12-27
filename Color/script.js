
const body = document.querySelector('body')
// console.log("hi")
const buttons = document.querySelectorAll('.button')

buttons.forEach(function (buttons) {

    buttons.addEventListener('click', function (e) {
        if (e.target.id === 'grey') {
            body.style.backgroundColor = 'grey';
        }
        if (e.target.id === 'blue') {
            body.style.backgroundColor = 'blue';
        }
        if (e.target.id === 'pink') {
            body.style.backgroundColor = 'pink';
        }
        if (e.target.id === 'green') {
            body.style.backgroundColor = 'green';
        }
    })
});