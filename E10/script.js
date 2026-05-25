const botao = document.querySelector(".botao")
const titulo = document.querySelector(".texto")
const indicadorCorTitulo = document.querySelector(".indicador-cor-titulo")
const indicadorCorPagina = document.querySelector(".indicador-cor-fundo--pagina")
const indicadorCorFundo = document.querySelector(".indicador-cor-fundo")

function gerarCorAleatoria(){

    let r = Math.floor(Math.random() * 256)
    let g = Math.floor(Math.random() * 256)
    let b = Math.floor(Math.random() * 256)

    return `rgb(${r}, ${g}, ${b})`
}


botao.addEventListener("click", function(){
    let cor = gerarCorAleatoria()

    indicadorCorTitulo.textContent = "Cor do titulo: " + cor
    titulo.style.color = cor
    
    cor = gerarCorAleatoria()
    
    indicadorCorFundo.textContent = "Cor do fundo: " + cor
    titulo.style.backgroundColor = cor


    cor = gerarCorAleatoria()


    indicadorCorPagina.textContent = "Cor da pagina: " + cor
    document.body.style.backgroundColor = cor

})

