

let tarefas = [
    {
    "nome":"teste1",
    "concluido":false
},
    {
    "nome":"teste2",
    "concluido":false
},
    {
    "nome":"teste3",
    "concluido":false
}
]



const form = document.querySelector(".tarefa")

const botao = document.querySelector(".adicionar")

const listaPendentes =
    document.querySelector(".lista--pendentes")

const listaConcluidas =
    document.querySelector(".lista--concluidas")

const contadorPendentes =
    document.querySelector(".contador--pendentes")

const contadorConcluidas =
    document.querySelector(".contador--concluidas")

let numeroConcluidas = 0

let numeroPendentes = 0

function atualizarContadores(){

    contadorPendentes.textContent =
        `Pendentes: ${numeroPendentes}`

    contadorConcluidas.textContent =
        `Concluídas: ${numeroConcluidas}`

}

function validarTarefa(texto){

    if(texto === ""){
        return false
    }
}

function criarVariaveis(){
    const texto = form.value

    let novoItem = document.createElement("li")

    let itemContainer =
        document.createElement("div")

    let textoItem =
        document.createElement("span")

    let botaoExcluir =
        document.createElement("button")

}

function adicionarClasses(){
    itemContainer.classList.add("item__container")

    textoItem.classList.add("item__texto")

    botaoExcluir.classList.add("item__excluir")

}


function adicionarTarefa(){

    if(validarTarefa(form.value === false)){
        return
    }

    numeroPendentes++

    atualizarContadores()

    criarVariaveis()

    adicionarClasses()

    botaoExcluir.textContent = "X"
    
    textoItem.textContent = texto
    
    textoItem.addEventListener("click", function(){

        if(textoItem.classList.contains("concluida")){

            numeroConcluidas--

            numeroPendentes++

            listaPendentes.appendChild(novoItem)

        }
        else{

            numeroConcluidas++

            numeroPendentes--

            listaConcluidas.appendChild(novoItem)

        }

        atualizarContadores()

        textoItem.classList.toggle("concluida")

    })

    botaoExcluir.addEventListener("click", function(){

        novoItem.remove()

        if(textoItem.classList.contains("concluida")){

            numeroConcluidas--

        }
        else{

            numeroPendentes--

        }

        atualizarContadores()

    })

    itemContainer.appendChild(textoItem)

    itemContainer.appendChild(botaoExcluir)

    novoItem.appendChild(itemContainer)

    listaPendentes.appendChild(novoItem)

    form.value = ""

}

botao.addEventListener("click", function(){

    adicionarTarefa()

})

form.addEventListener("keydown", function(event){

    if(event.key === "Enter"){

        adicionarTarefa()

    }

})