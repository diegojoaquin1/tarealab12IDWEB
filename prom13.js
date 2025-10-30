function crearContador(valorInicial = 0) {
    let contador = valorInicial;
    
    const incrementar = () => {
        contador++;
        return contador;
    };
    
    const resetear = () => {
        contador = valorInicial;
        return contador;
    };
    
    const obtener = () => contador;
    
    return {
        incrementar,
        resetear,
        obtener
    };
}

const contador = crearContador(5);
console.log(contador.obtener());    
console.log(contador.incrementar()); 
console.log(contador.incrementar()); 
console.log(contador.resetear());    
