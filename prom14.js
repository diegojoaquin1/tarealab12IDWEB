function acumulador(valorInicial = 0) {
    let total = valorInicial;
    
    return function(nuevoValor) {
        total += nuevoValor;
        return total;
    };
}

const acumular = acumulador(10);
console.log(acumular(5));  
console.log(acumular(3));  
console.log(acumular(-2)); 
