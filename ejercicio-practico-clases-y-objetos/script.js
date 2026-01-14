// 1. Clase Alumno
class Alumno {
  constructor(nombre, edad, carrera, correo) {
    this.nombre = nombre;
    this.edad = edad;
    this.carrera = carrera;
    this.correo = correo;
  }

  mostrarInfo() {
    console.log(
      `Nombre: ${this.nombre}
      Edad: ${this.edad}
      Carrera: ${this.carrera}
      Correo: ${this.correo}`
    );
  }
}

// 2. Clase BandaMusical
class BandaMusical {
  constructor(nombre, genero, integrantes, discos) {
    this.nombre = nombre;
    this.genero = genero;
    this.integrantes = integrantes;
    this.discos = discos;
  }

  mostrarInfo() {
    console.log(
      `Banda: ${this.nombre}
      Género: ${this.genero}
      Integrantes: ${this.integrantes}`
    );
  }

  listarDiscos() {
    console.log("Discos publicados:");
    this.discos.forEach((disco) => console.log("- " + disco));
  }
}

// Objeto BandaMusical
const banda = new BandaMusical("Queen", "Rock", 4, [
  "Queen",
  "A Night at the Opera",
  "The Game",
]);

// 3. Clase Perro
class Perro {
  constructor(nombre, raza, edad) {
    this.nombre = nombre;
    this.raza = raza;
    this.edad = edad;
  }

  mostrarInfo() {
    console.log(
      `Nombre: ${this.nombre}
      Raza: ${this.raza}
      Edad: ${this.edad}`
    );
  }

  ladrar() {
    console.log("¡Guau guau!");
  }
}

// Objeto Perro
const perroFamoso = new Perro("Scooby-Doo", "Gran Danés", 7);

// Pruebas
const alumno = new Alumno("Juan", 20, "Ingeniería", "juan@mail.com");

alumno.mostrarInfo();
console.log("-------------------");
banda.mostrarInfo();
console.log("-------------------");
banda.listarDiscos();
console.log("-------------------");
perroFamoso.mostrarInfo();
console.log("-------------------");
perroFamoso.ladrar();
console.log("-------------------");
