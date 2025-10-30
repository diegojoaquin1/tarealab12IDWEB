function ejecutarOperacion(fn, x, y) {
    return fn(x, y);
}

const suma = (a, b) => a + b;
const resta = (a, b) => a - b;
const multiplicacion = (a, b) => a * b;

console.log(ejecutarOperacion(suma, 10, 5));           
console.log(ejecutarOperacion(resta, 10, 5));         
console.log(ejecutarOperacion(multiplicacion, 10, 5)); 
