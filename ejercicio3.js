function invertirClaveValor(map){
    let nuevoMap=new Map([]);
    for([clave, valor] of map){
        nuevoMap.set(valor, clave);
    }
    return nuevoMap;
}
const map=new Map([
    ["Sebastian", 17],
    ["Jerald", 18]
]);
console.log(invertirClaveValor(map));