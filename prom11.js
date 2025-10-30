function procesarTexto(texto) {
    
    function limpiarEspacios(cadena) {
        return cadena.trim().replace(/\s+/g, ' ');
    }
    function contarPalabras(cadenaLimpia) {
        if (cadenaLimpia === "") {
            return 0;
        }
        return cadenaLimpia.split(' ').length;
    }
    const textoLimpio = limpiarEspacios(texto);
    const totalPalabras = contarPalabras(textoLimpio);
    return {
        textoLimpio: textoLimpio,
        conteo: totalPalabras
    };
}
const textoEjemplo = "   Hola     Mundo. Este es un   ejemplo.   ";
const resultado = procesarTexto(textoEjemplo);
console.log(`Texto Limpio: "${resultado.textoLimpio}"`);
console.log(`Conteo de Palabras: ${resultado.conteo}`);

