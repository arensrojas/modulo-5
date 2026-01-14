// Abstracción: ocltar detalles de la implementación y muestra solo lo necesario
// se centra en lo esencial y oculta detalles internos
class Personaje {
  #name;
  energy = 10;

  constructor(nombre) {
    this.#name = nombre;
  }

  presentate() {
    return `Hola, mi nombre es ${this.#name}`;
  }
}

const mario = new Personaje('Mario');

console.log(mario.presentate());
