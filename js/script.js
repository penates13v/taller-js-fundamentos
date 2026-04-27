// --- PARTE 1: VARIABLES Y TIPOS DE DATOS ---

// Ejercicio 1 (Variables) [cite: 26, 27, 28, 29, 30, 31]
let nombre = "Tu Nombre"; // Cambia esto por tu nombre
let edadPersona = 25;     // Cambia esto por tu edad
let estudiandoJS = true;

console.log("Nombre:", nombre);
console.log("Edad:", edadPersona);
console.log("¿Estudia JS?:", estudiandoJS);

// Ejercicio 2 (Array y Objetos) [cite: 40, 41, 42]
let comidasFavoritas = ["Pizza", "Sushi", "Tacos", "Pasta", "Hamburguesa"];
let producto = {
    nombre: "Teclado Mecánico",
    precio: 150000,
    disponible: true
};

console.log("Mis comidas favoritas:", comidasFavoritas);
console.log("Información del producto:", producto);


// --- PARTE 2: CONDICIONALES ---

// Ejercicio 3 [cite: 52, 53, 54, 55]
let edad = 20; // Puedes cambiar este valor para probar

if (edad >= 18) {
    console.log("Eres mayor de edad");
} else {
    console.log("Eres menor de edad");
}


// --- PARTE 3: CICLOS ---

// Ejercicio 4 [cite: 62, 63]
console.log("Números del 1 al 20:");
for (let i = 1; i <= 20; i++) {
    console.log(i);
}


// --- PARTE 4: FUNCIONES ---

// Ejercicio 5 (Suma simple) [cite: 70, 71, 72, 73, 74]
function sumar(a, b) {
    return a + b;
}
console.log("Resultado suma (5 + 10):", sumar(5, 10));

// Mini Reto Final: Calculadora [cite: 75, 77, 78, 79, 80, 81, 82]
const restar = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => a / b;

console.log("Calculadora - Resta:", restar(10, 4));
console.log("Calculadora - Multiplicación:", multiplicar(6, 7));
console.log("Calculadora - División:", dividir(20, 5));