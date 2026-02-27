'use strict'

const imagens = [
    './img/goku_arabe.jfif',
    './img/goku_careca.jpg',
    './img/macaco_nft.webp',
    './img/meme_2010.jpg',
    './img/cebola_chora.jpg',
    './img/Cebolinha.png'
]

function criarImagem (urlImagem) {
    const galeria = document.getElementById ('galeria')

    const figure = document.createElement ('figure')

    const img = document.createElement ('img')
    img.src = urlImagem

    const figcaption = document.createElement ('figcaption')
    figcaption.textContent = 'Imagens'

    galeria.appendChild (figure)
    figure.appendChild (img)
    figure.appendChild (figcaption)
      
}

function carregarImagens() {
    imagens.forEach(criarImagem)
}

carregarImagens()