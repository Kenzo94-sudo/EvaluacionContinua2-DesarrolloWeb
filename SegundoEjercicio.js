/*EN BASE A UNA LISTA DE NUMERO DEVUELVE 
LA SUMA TOTAL QUE TIENE LA LISTA 
Y EL NUMERO MAS GRANDE*/
function calcularSumaYMaximo(numeros) {
  if (!numeros || numeros.length === 0) {
    
    return { sumaTotal: 0, numeroMaximo: 0 };
  }
}
const lista = [1, 3, 5, 10, 22, 12];

const resultados = lista.reduce((acumulador, actual) => {
    
  
    acumulador.sumaTotal += actual;

    if (actual > acumulador.numeroMaximo) {
        acumulador.numeroMaximo = actual;
    }
    
    return acumulador;
}, { 
  
    sumaTotal: 0, 
    numeroMaximo: lista[0] 
});

console.log(`Suma Total: ${resultados.sumaTotal}`);   
console.log(`Número Más Grande: ${resultados.numeroMaximo}`); 

