function numeroEnArreglo(arr){
    let mapaContador=new Map([]);
    for(let i=0; i<arr.length; i++){
        if(mapaContador.has(arr[i]))
            mapaContador.set(arr[i], mapaContador.get(arr[i])+1);
        else
            mapaContador.set(arr[i], 1);
    }
    return mapaContador;
}
console.log(numeroEnArreglo([1, 1, 2, 2, 2, 3, 4]));