// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let input = document.getElementsById('amigo');
//let invitado = prompt('Pon un nombre por favor');
var amigos = [];

console.log(amigos);

function limpiar(){
     input.value = '';
}
function mostrarAmigos(){
    let lista = document.getElementById(listaAmigos);
    lista.innerHTML = '';
    for (let i = 0; i < amigos.length; i++){
        let item = document.createElement('LI');
        item.textContent = amigos[i];
        lista.appendChild(item);
    }
}
function agregarAmigo(){
    let valor = input.value;

    console.log(valor);
    if(valor == []){
        alert('Por favor, inserte un nombre');
    }else{
        amigos.push(valor);
    }
    limpiar();
    mostrarAmigos();
}

// Crear un array vacío
//let nombres = [];

// Función para agregar un nombre al array
//function agregarNombre(nombre) {
  //nombres.push(nombre);
//}


//console.log(nombres[0]); // Output: Ana