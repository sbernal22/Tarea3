function cambiarValor(objeto){
    objeto.ciudadResidencia="Arequipa";
    return objeto;
}
const persona={
    nombre: "Sebastian",
    edad: "17",
    ciudadResidencia: "Lima"
};
console.log(cambiarValor(persona));