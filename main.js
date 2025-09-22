let bodyy = document.querySelector(`body`)
let links = document.querySelectorAll(`a`)
let texts = document.querySelectorAll(`p`)
let lightBtn = document.querySelector(`.lightBtn`)
let darkBtn = document.querySelector(`.darkBtn`)





function light() {
    bodyy.classList.add('active')
    links.forEach(link => {
        link.style.color = `black`
    })

    texts.forEach(text => {
        text.style.color = `black`
    });

    lightBtn.classList.add('active')
    darkBtn.classList.add('active')
}


function night() {

    bodyy.classList.remove('active')

    links.forEach(link => {
        link.style.color = `white`
    })

    texts.forEach(text => {
        text.style.color = `white`
    });
    darkBtn.classList.remove('active')
    lightBtn.classList.remove('active')
}
