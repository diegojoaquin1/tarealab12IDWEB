function media(...numeros) {
    if (numeros.length === 0) return 0;
    
    const suma = numeros.reduce((total, num) => total + num, 0);
    return suma / numeros.length;
}

console.log(media(5, 10, 15));           
console.log(media(2, 4, 6, 8, 10));      
console.log(media(1));                   
console.log(media());                    
