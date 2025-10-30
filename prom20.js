function descargaArchivo(url, callback) {
    console.log("Descargando...");
    
    setTimeout(() => {
        callback(url);
    }, 2000);
}

descargaArchivo("file:///C:/Users/usuario/Downloads/Laboratorio12%20JavaScript02.pdf", function(url) {
    console.log(`Descarga completa de ${url}`);
});
