// Clase padre
class Animal {
  constructor(nombre) {
    this.nombre = nombre;
  }

  respirar() {
    return `${this.nombre} está respirando`;
  }
}

// Clase hija/heredera
class Perro extends Animal {
  hacerSonido() {
    return 'Guau!';
  }
}

const miPerro = new Perro('Max');
console.log(miPerro.hacerSonido());
