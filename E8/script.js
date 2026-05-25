const contador = document.querySelector('.contador');
const botaoSomar = document.querySelector('.somar');
const botaoSubtrair = document.querySelector('.subtrair');
const botaoReset = document.querySelector('.reset');
let numero = 0;

function atualizarContador() {
    contador.textContent = numero;
}


botaoSomar.addEventListener('click', function() {
    numero++;
    atualizarContador();
});

botaoSubtrair.addEventListener('click', function() {
    numero--;
    atualizarContador();
});


botaoReset.addEventListener("click", function() {

    numero = 0;
    atualizarContador();

})
