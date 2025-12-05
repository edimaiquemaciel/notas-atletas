let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];

function obterMediaValida(){
    for(i = 0; i < atletas.length; i++) {
        let notasOrdenadas = atletas[i].notas.sort((a,b) => b - a);
        let notasComputadas = notasOrdenadas.slice(1,4);
        let media = notasComputadas.reduce(function(total, atual){
            return total + atual
        }) / notasComputadas.length

        let resultado = `
        Atleta: ${atletas[i].nome} 
        Notas Obtidas: ${atletas[i].notas.join(", ")} 
        Média Válida: ${media.toFixed(2)}
        `
        console.log(resultado);
    }
}


obterMediaValida();