function operacionesMatematicas() {
    const sumar = (a, b) => a + b;
    const restar = (a, b) => a - b;
    const multiplicar = (a, b) => a * b;
    const dividir = (a, b) => b !== 0 ? a / b : "Error: división por cero";
    
    return {
        sumar,
        restar,
        multiplicar,
        dividir
    };
}

const operaciones = operacionesMatematicas();
console.log(operaciones.sumar(5, 3));     
console.log(operaciones.restar(10, 4));    
console.log(operaciones.multiplicar(3, 7)); 
console.log(operaciones.dividir(15, 3));   
