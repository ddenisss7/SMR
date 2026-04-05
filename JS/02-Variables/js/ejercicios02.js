//Eje 1 no lo hago

//Eje 2
let numero = 33;
let doble = numero * 2;
let triple = numero * 3;
console.log("el doble de " + numero + " es " + doble + " y el triple es " + triple)

//Eje 3
let celsius = 33
let fahrenheit = (celsius * 9/5) + 32
console.log(celsius + "°C son " + fahrenheit + "°F")

//Eje 4
console.log("no voy a hacer el 4")

//Eje 5
let edad1= 36;
let edad2= 28;

if (edad1 > edad2) {
    console.log("edad1 es mayor que edad2")
}

if (edad1 < edad2) {
    console.log("edad1 es menor que edad2")
}

// Ejercicio 6
let nota1 = 7
let nota2 = 10
let nota3 = 4.15
let promedio = (nota1 + nota2 + nota3) / 3 
console.log("El promedio es " + promedio)

// Ejercicio 7
let minutos = 450
let horas = minutos / 60
let horasbien = Math.trunc(horas)
let resto = minutos % 60
console.log("El viaje dura " + horasbien + " horas y " + resto + " minutos")

// Ejercicio 8
let largo = 50
let ancho = 30
let area = largo * ancho
let perimetro = 2 * (largo + ancho)
console.log ( "El área es " + area + " y el perimetro es " + perimetro )

//Ejercicio 9
let precio = 600
let descuento = 20
let condescuento = (precio * descuento) / 100
let preciofinal = precio - condescuento

console.log("El precio final es " + preciofinal)