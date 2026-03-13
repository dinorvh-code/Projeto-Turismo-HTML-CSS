const blocodestinos = document.querySelector(".blocodestinos")

const destinos = [

{
nome: "Paris",
descricao: "+100 Tours",
img: "assets/images/destino01.png"
},

{
nome: "Singapoure",
descricao: "+300 Tours",
img: "assets/images/destino02.png"
},

{
nome: "Roma",
descricao: "+400 Tours",
img: "assets/images/destino03.png"
},

{
nome: "Bangkok",
descricao: "+100 Tours",
img: "assets/images/destino04.png"
},

{
nome: "Bali",
descricao: "+600 Tours",
img: "assets/images/destino05.png"
},

{
nome: "Phuket",
descricao: "+200 Tours",
img: "assets/images/destino06.png"
},

{
nome: "Tokyo",
descricao: "+700 Tours",
img: "assets/images/destino07.png"
},

{
nome: "Copadocia",
descricao: "+900 Tours",
img: "assets/images/destino08.png"
}

]

function mostrarDestinos(listaDestinos){

blocodestinos.innerHTML = ""

listaDestinos.forEach(destino => {

blocodestinos.innerHTML += `

<div class="destino-01">

<img src="${destino.img}" alt="${destino.nome}">
<p class="descricao-destinos">${destino.nome}</p>
<p class="minidescricao-destinos">${destino.descricao}</p>

</div>

`

})

}

/* mostrar apenas o primeiro destino */
mostrarDestinos([destinos[0]])

/* hover no container */
blocodestinos.addEventListener("mouseover", () => {
mostrarDestinos(destinos)
})