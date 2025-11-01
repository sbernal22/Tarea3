class cuentaBancaria{
    constructor(titular, saldo){
        this.titular=titular;
        this.saldo=saldo;
    }
    depositar(monto){
        this.saldo+=monto;
    }
    retirar(monto){
        if(this.saldo<monto){
            console.log("Monto mayor a saldo");
        }
        else{
            this.saldo-=monto;
        }
    }
}