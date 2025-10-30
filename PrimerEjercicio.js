/* EN BASE A UNA LISTA DE 
TEXTOS INDIQUE EN QUE POSICION
(INDEX) SE ENCUENTRA EL TEXTO 
MAS GRANDE EN JAVASCRIPT*/

function encontrarTextoMasLargo(textos) {
  if (textos.length === 0) {
    return ; 
  }

  const indiceDelMasLargo = textos.reduce((indiceActual, texto, index) => {
    if (texto.length > textos[indiceActual].length) {
      return index; 
    }
    return indiceActual; 
  }, 0); 
  return indiceDelMasLargo;
}



const listaDeTextos = [
  "Hola",
  "JavaScript",
  "Es",
  "Genial",
  "Programación",
  "Web"
];

const indice = encontrarTextoMasLargo(listaDeTextos);
const textoMasLargo = listaDeTextos[indice];

console.log("Lista:", listaDeTextos);
console.log("El texto más grande es:", textoMasLargo);
console.log("Su posición (índice) es:", indice); 

