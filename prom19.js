function filtrarArreglo(arr, callback) {
    const resultado = [];
    for (let elemento of arr) {
        if (callback(elemento)) {
            resultado.push(elemento);
        }
    }
    return resultado;
}

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const pares = filtrarArreglo(numeros, num => num % 2 === 0);
console.log(pares); 

const mayoresA5 = filtrarArreglo(numeros, num => num > 5);
console.log(mayoresA5); 
