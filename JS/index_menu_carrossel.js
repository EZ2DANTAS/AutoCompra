const faixa = document.querySelector('.faixa');
const imagens = document.querySelectorAll('.faixa img');
const proxImg = document.querySelector('.proximo');
const anteImg = document.querySelector('.anterior');


let index = 0;

function atualizarCarrossel()
{
    const width = imagens[0].clientWidth;
    faixa.style.transform = `translateX(-${index * width}px)`;
}

proxImg.addEventListener('click', () =>{
    index++;
    if(index >= imagens.length){
        index = 0;
    }
    atualizarCarrossel();
});

anteImg.addEventListener('click', () =>{
    index--;

    if(index < 0){
        index = imagens.length - 1;
    }
    atualizarCarrossel();
});

window.addEventListener('resize', atualizarCarrossel);