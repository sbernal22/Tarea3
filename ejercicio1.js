function devolverMapa(arr1, arr2){
    let nuevoMap=new Map([]);
    for(let i=0; i<arr1.length; i++){
        nuevoMap.set(arr1[i], arr2[i]);
    }
    return nuevoMap;
}
console.log(devolverMapa(["Peru", "Chile"], ["Lima", "Santiago"]));