
//Ejercicio 1.1
var nombre = "Violette";
console.log(nombre);
nombre = "Laura";
console.log(nombre);

//Ejercicio 1.2
const apellido = "López";
apellido = "Martínez";
console.log(apellido);
// con const no se puede reasignar porque es inmutable

//Ejercicio 1.3
if (false) {
    let edad = 20;
}
console.log(edad);
// con let dentro de un bloque if, la variable no existe fuera de ese bloque

// 2. Tipos de Datos
  
let texto = "Hola";    //String
let numero = 42;       //Number
let booleano = true;   //Boolean
let vacio = null;      //Null
let indefinido         //Undefined

console.log(typeof texto, typeof numero, typeof booleano, typeof vacio, typeof indefinido);

let persona = { nombre: "luis", edad: 30};
let hobbies = ["leer", "Correr", "Viajar"];
console.log("persona es:",typeof persona) //object
console.log("hobbies es:", typeof hobbies) //object (pero array)

// 3.Conversión de Tipos

// Ejercicio 3.1
let numero1 = 10;
let numero2 = "5";
console.log(numero1 + numero2); // "105" (concatenación)
console.log(numero1 * numero2); // 50 (conversión implícita)

// Ejercicio 3.2
console.log(String(25)); // "25"
console.log(Number("100")); // 100
console.log(Boolean("")); // false
console.log(Boolean("hola")); // true

// 4. Operadores, condicionales, ciclos y excepciones

console.log(10 === "10"); // false (tipo diferente)
console.log(10 == "10"); // true (conversión implícita)

let numeroTest = 7;
if (numeroTest % 2 === 0) {
    console.log("es par");
} else {
    console.log("es impar");
}
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

try {
    throw new Error("Este es un error.");
} catch (error) {
    console.log("Ups, ocurrió un error amigable:", error.message);
}

// 5. Funciones y arrow functions 

function multiplicar (a, b) {
    return a * b;
}
 console.log("Multiplicar tradicional:", multiplicar(3,4));

 const multiplicarFlecha = (a,b) => a * b;
 console.log("Multiplicar arrow:", multiplicarFlecha(5, 6));
 
 const saludar = () => "Hola a todos";
 console.log(saludar());

 // 6. Scope y contextos

 let globalVar = "Soy global";

 function miFuncion() {
    let localVar = "Soy local";
    console.log(globalVar);
    console.log(localVar);
 }

 miFuncion();
 console.log(localVar); // error


let coche = {
    marca: "Toyota",
    mostrarMarca: function() {
        console.log("La marca es:", this.marca);
    }
};
coche.mostrarMarca(); 

 // 7. Arrays

 let frutas = ["Manzana", "Banana"];
 frutas.push("Naranja");
 console.log("Con push:", frutas);
 frutas.pop();
 console.log("Con pop:", frutas);

let numeros = [1, 2, 3];
let dobles = numeros.map(n => n * 2);
console.log("Map:", dobles);
let mayores = numeros.filter(n => n > 1);
console,log("filter:", mayores);

frutas.forEach(fruta => console.log("Fruta:", fruta));
console.log("Find:", frutas.find(f => f === "Banana"));
console.log("FindIndex:", frutas.findIndex(f => f === "Manzana"));

// 8. Objetos y clases 

let libro = {
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    mostrarInfo: function() {
        console.log(`Título: ${this.titulo}, Autor: ${this.autor}`);
    }
};
libro.mostrarInfo();


class animal {
    constructor(nombre) {
        this.nombre = nombre;
    }
    saludar() {
        return `Hola, soy ${this.nombre}`;
    }
}
let animal = new Animal("Tigre");
console.log(animal.saludar());

class Perro extends Animal {
    constructor(nombre, raza) {
        super(nombre);
        this.raza = raza;
    }
}

let perro = new Perro("Firulais", "Labrador");
console.log(perro.saludar(), "y soy un", perro.raza);

