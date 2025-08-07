let numeroSecreto = 0; 
let intentos = 1;
let maximoIntentos = 6;
let listaNumerosSorteado = [];
let numeroMax = 10;

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function verificarIntento() {
    if (intentos <= maximoIntentos) {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value); 
    
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p',`Acertaste el número ${numeroSecreto} en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p','El número secreto es menor');
        }else {
            asignarTextoElemento('p','El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
    }else{
        asignarTextoElemento('p',`Has agotado los intentos, el número secreto era: ${numeroSecreto}`);
    }
}

function limpiarCaja(){
   document.querySelector('#valorUsuario'). value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMax) + 1;
    
        if (listaNumerosSorteado.length == numeroMax) {
         asignarTextoElemento('p', ' Ya se han sorteado todos los números posibles'); 
         return null;
        }else{
            if (listaNumerosSorteado.includes(numeroGenerado)) {// recorre el arreglo con includes y devuerlve  true si encuentra el valor
             return generarNumeroSecreto();
            }else{
             listaNumerosSorteado.push(numeroGenerado);;
             return numeroGenerado;
            }
        }  
    }

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego de adivinanza');
    asignarTextoElemento('p', `Indica un número entre 1 y ${numeroMax}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.getElementById('reiniciar').setAttribute('disabled', 'true');
}

    condicionesIniciales();
