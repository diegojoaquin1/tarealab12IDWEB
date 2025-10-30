function crearSecuencia(inicio, paso) {
    let valorActual = inicio - paso; 
    
    return function() {
        valorActual += paso;
        return valorActual;
    };
}

const secuencia = crearSecuencia(2, 3);
console.log(secuencia()); 
console.log(secuencia()); 
console.log(secuencia()); 
console.log(secuencia()); 

const otraSecuencia = crearSecuencia(10, 2);
console.log(otraSecuencia()); 
console.log(otraSecuencia()); 
console.log(otraSecuencia());

