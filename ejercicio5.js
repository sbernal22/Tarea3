function recorrerObjeto(objeto){
    const claves=Object.keys(objeto);
    for(let propiedad of claves){
        console.log(propiedad);
    }
    return claves.length;
}
const carro={
    color: "Rojo",
    placa: "A1A-999",
    marca: "Toyota"
};
console.log(recorrerObjeto(carro));
