function mostrarDatos(nombre, edad, ...hobbies) {
    console.log(`Nombre: ${nombre}`);
    console.log(`Edad: ${edad}`);
    console.log(`Hobbies: ${hobbies.length > 0 ? hobbies.join(', ') : 'No tiene hobbies'}`);
}

mostrarDatos("Ana", 25, "lectura", "natación", "cocina");
mostrarDatos("Carlos", 30);