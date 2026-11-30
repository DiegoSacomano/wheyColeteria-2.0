/* menu hamburguer aparecer */

const btnMobile = document.querySelector('.btn-mobile')
const navegador = document.querySelector('nav')

btnMobile.addEventListener('click', () => {
    navegador.classList.toggle('ativo')
})

/* depoimentos */

const btnPrevius = document.querySelector('#previus')
const btnNext = document.querySelector('#next')
const numberChange = document.querySelector('#number-change')
const numberChangeMobile = document.querySelector('#number-change-mobile')
const texto = document.querySelector('#texto')
const namePerson = document.querySelector('#name-person')

const boxComments = [
    {texto: 'O sabor surpreende e a textura é simplesmente incrível.', name: 'Bitelo'},
    {texto: 'A melhor sobremesa pra quem quer aproveitar sem peso', name: 'Juliana'},
    {texto: 'Diferente em sabor, textura e cremosidade.', name: 'Carlos'},
]

let numberInitial = 1
let textInitial = 0

const functionNext = () => {

    if(textInitial < boxComments.length -1) {

        textInitial++
    }else {
        textInitial = 0
    }

    texto.innerHTML = boxComments[textInitial].texto
    namePerson.innerHTML = boxComments[textInitial].name


   if(numberInitial < 3) {
        numberInitial++
   }else {
        numberInitial = 1
   }

   numberChange.innerHTML = `0${numberInitial}`
   numberChangeMobile.innerHTML = `0${numberInitial}`
}

const functionPrevius = () => {

    textInitial--
    numberInitial--

    if(textInitial < 0) {
        
        textInitial = boxComments.length -1
    }

    texto.innerHTML = boxComments[textInitial].texto
    namePerson.innerHTML = boxComments[textInitial].name

    if(numberInitial === 0) {
        numberInitial = 3
    }

    numberChange.innerHTML = `0${numberInitial}`
    numberChangeMobile.innerHTML = `0${numberInitial}`     
}