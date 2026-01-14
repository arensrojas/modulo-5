class Personaje {
  #nombre;
  #vida = 100;

  constructor(nombre) {
    this.#nombre = nombre;
  }

  // Getters: para obtener datos (propiedades) del objeto
  getNombre() {
    return this.#nombre;
  }
  getVida() {
    return this.#vida;
  }

  // Setters: para asignar nuevo valor a propiedades del objeto
  setVida(nuevaVida) {
    this.#vida = nuevaVida;
  }
}

// Crear clase hija Guerrero y Mago
class Guerrero extends Personaje {
  constructor(nombre, fuerza) {
    super(nombre);
    this.fuerza = fuerza;
  }

  sobreMi() {
    return `Hola, soy ${this.getNombre()} y mi fuerza es de ${this.fuerza}`;
  }
}

class Mago extends Personaje {
  constructor(nombre, mana) {
    super(nombre);
    this.mana = mana;
  }

  sobreMi() {
    return `Hola, soy ${this.getNombre()} y mi maná es de ${this.mana}`;
  }
}

import datos from './datos.json' with { type: 'json' };
console.log(datos);
// console.log(typeof datos)

const guerrero = new Guerrero(datos[0].nombre, datos[0].fuerza)
const mago = new Mago(datos[1].nombre, datos[1].mana)

console.log(guerrero.sobreMi())
console.log(mago.sobreMi())

// Array de Heroes Mockup en JSON
import guerreros from './MOCK_DATA (1).json' with { type: 'json' }

// array para almacenar guerreros instanciados
const guerrerosInst = []

// recorre array obtenido desde el json
guerreros.forEach(guerrero => guerrerosInst.push(new Guerrero(guerrero.nombre, guerrero.fuerza)))

// recorre de array de objetos instanciados, solamente imprimirá los datos del guerrero provenientes del método sobreMi()
guerrerosInst.forEach(guerrero => console.log(guerrero.sobreMi()))