"use strict";

function suma(a, b) {
//    console.log(a + b);
    return (a + b);
}

function sumaNumeros(max) {
    let suma = 0;
    for(let i = 0; i <= max; i++){
        suma += i;
    }
    return suma;
}

// Suma todos los numeros desde 1 hasta max
// pero nos saltamos el 4 y el 7
function sumaCasiTodos(max) {
    let total = 0;
    for(let i = 0; i <= max; i++) {
        if(i != 4 && i != 7) {
            total += i;
        }
    }
    return total;
}

function sumaCuadrados(max) {
    let resultado = 0;
    for(let i = 0; i <= max; i++) {
        resultado += i * i;
    }
    return resultado;
}

function sumaPares(max) {
    let total = 0;
    for(let i = 0; i <= max; i++) {
        if(i % 2 == 0) {
            total += i;
        }
    }
    return total;
}

function esPrimo(numero) {
    if(numero == 1) {
        return false;
    }

    if(numero == 2) {
        return true;
    }

    for(let i = 2; i < numero; i++) {
        if(numero % i == 0) {
            return false;
        }
    }

    return true;
}

function sumaPrimos(max) {
    let total = 0;
    for(let i = 0; i <= max; i++) {
        if(esPrimo(i)) {
            total += i;
        }
    }
    return total;
}

// FIZZ BUZZ !!
// 1 2 FIZZ 4 BUZZ FIZZ 7 8 FIZZ BUZZ 11 FIZZ 13 14 FIZZBUZZ...
function fizzBuzz(max) {
    for(let i = 1; i <= max; i++) {
        let cadena = "";
        if(i % 3 == 0) { cadena += "FIZZ"; }
        if(i % 5 == 0) { cadena += "BUZZ"; }
        if(!cadena) { cadena = i; }
        console.log(cadena);
    }
}

function verificarDNI(numeroDNI) {
    const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
    
}

function verificarTarjeta(numeroTarjeta) {
    const digitosTarjeta = [...numeroTarjeta].reverse();
    console.log(digitosTarjeta)

    let total = 0;
    for(let i = 0; i < digitosTarjeta.length; i++) {
        let digito = parseInt(digitosTarjeta[i]);
        if(i % 2 == 0) {
            total += digito;
        } else {
            digito *= 2;
            if(digito > 9) {
                digito = digito - 9;
            }
            total += digito;
        }
    }
    console.log(total)

    return (total % 10 == 0);
}


// numeroTarjeta como string
// devuelve true si pasa el algoritmo de Luhn
// o false en caso contrario
function verificarTarjeta2(numeroTarjeta) {
    // comprobar que el dato es valido
    // ...

    let arrayDigitos = []
    for(let i = 0; i < numeroTarjeta.length; i++) {
        // Forma 1
        arrayDigitos.push(parseInt(numeroTarjeta.charAt(i)))
        // Forma 2
        arrayDigitos[i] = parseInt(numeroTarjeta.charAt(i))
        // Forma 3
        arrayDigitos[i] = parseInt(numeroTarjeta[i])
    }

    // Forma 4
    arrayDigitos = numeroTarjeta.split("")

    // Forma 5
    arrayDigitos = [...numeroTarjeta]

    // Forma 6 -> usar directamente el string numeroTarjeta

    // Invierto el array
    arrayDigitos = arrayDigitos.reverse();

    let suma = 0
    for(let i = 0; i < arrayDigitos.length; i++) {
        if(i % 2 == 0) {
            // estos son los elementos IMPARES
            // porque el indice 0, 2, 4 corresponde a los
            // elementos 1, 3, 5...

            suma += parseInt(arrayDigitos[i])
        } else {
            // estos son los pares
            let doble = parseInt(arrayDigitos[i]) * 2
            // reduzco doble en caso de que tenga 2 digitos
            if(doble > 9) { 
                // forma 1:
                doble -= 9
                // forma 2:
                let digito1 = String(doble).charAt(0)
                let digito2 = String(doble).charAt(1)
                doble = parseInt(digito1) + parseInt(digito2)
            }
            // sumo al total
            suma += doble
        }
    }

    // Devuelvo true o false
    if(suma % 10 == 0) {
        return true
    } else { 
        return false
    }
    // equivale a:
    return (suma % 10 == 0);
}


function invertirArray(array) {
    let arrayInvertido = []
    for(let i = array.length - 1; i >= 0; i--) {
        arrayInvertido.push(array[i])
    }
    return arrayInvertido
}

// pasar cadena a camelCase
//  "hola mundo" -> "holaMundo"
//  "HOLA MUNDO" -> "holaMundo"
function camelizar(cadena) {
    cadena = cadena.toLowerCase();
    let cadenaCamelizada = "";
    let siguienteMayusculas = false;

    for(let caracter of cadena) {
        if(caracter == " ") {
            siguienteMayusculas = true;
        }
        else if(siguienteMayusculas) {
            cadenaCamelizada += caracter.toUpperCase();
            siguienteMayusculas = false;
        }
        else {
            cadenaCamelizada += caracter
        }
    }

    return cadenaCamelizada;
}

// kebab case
//  " hola mundo " -> "hola-mundo"
//  "Hola              MUNDO" -> "hola-mundo"
function kebabizar(cadena) {
    let cadenaKebabizada = ''
    let ignorarSiguiente = false
    cadena = cadena.toLowerCase().trim()

    for(let i = 0; i < cadena.length; i++) {
        if(cadena[i] !== ' ') {
            cadenaKebabizada += cadena[i]
            ignorarSiguiente = false
        }
        else if(!ignorarSiguiente) {
            cadenaKebabizada += '-'
            ignorarSiguiente = true
        }
    }
    return cadenaKebabizada;
}

function kebabizar2(cadena) {
    cadena = cadena.toLowerCase()
    let cadenaSeparada = cadena.split(' ')
    let arrayKebabizado = []
    
    for(let i = 0; i < cadenaSeparada.length; i++) {
        if(cadenaSeparada[i] !== '') {
            let palabra = cadenaSeparada[i]
            arrayKebabizado.push(palabra)
        }
    }
    return arrayKebabizado.join('-')
}

function kebabizar3(cadena) {
    let cadenaFinal = ''
    cadena = cadena.toLowerCase().trim()

    for(let i = 0; i < cadena.length; i++) {
        if(cadena[i] !== ' ') {
            cadenaFinal += cadena[i]
        }
        else {
            if(cadenaFinal[cadenaFinal.length - 1] !== '-') {
                cadenaFinal += '-'
            }
        }
    }

    return cadenaFinal
}

// utilizando for-of
function kebabizar4(cadena) {
    let cadenaFinal = ''
    cadena = cadena.toLowerCase().trim()

    for(let caracter of cadena) {
        if(caracter !== ' ') {
            cadenaFinal += caracter
        }
        else {
            if(cadenaFinal.at(-1) !== '-') {
                cadenaFinal += '-'
            }
        }
    }

    return cadenaFinal
}