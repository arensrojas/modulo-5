// Ocultar detalles internos de un objeto y solamente vamos a exponer lo necesario. Protege la integridad de los datos y evita modificaciones indebidas
class CuentaBancaria {
  #saldo;

  constructor(saldoInicial) {
    this.#saldo = saldoInicial;
  }

  depositar(monto) {
    this.#saldo += monto;
    return `Se depositaron ${monto} pesos a la cuenta`;
  }

  // Getter
  verSaldo() {
    return this.#saldo;
  }
}

const cuentaRut = new CuentaBancaria(120000);
console.log(cuentaRut.depositar(120000));
console.log(cuentaRut.verSaldo());
// console.log(cuentaRut.#saldo); // SyntaxError
