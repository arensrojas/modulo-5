class Usuario {
  constructor(nombre, correo) {
    this.nombre = nombre;
    this.correo = correo;
  }

  mostrarInfo() {
    return `Nombre: ${this.nombre}, Correo: ${this.correo}`;
  }
}

class Administrador extends Usuario {
  constructor(nombre, correo, permiso) {
    super(nombre, correo);
    this.permiso = permiso;
  }

  mostrarInfo() {
    console.log(
      `Nombre: ${this.nombre}, Correo: ${this.correo}, Permiso admin: ${this.permiso}`
    );
  }
}

// Crear instancias y mostrar info
const usuario1 = new Usuario("Irina", "irina@mail.com");
const admin1 = new Administrador("Patricio", "patricio@mail.com", true);

console.log(usuario1.mostrarInfo());
console.log(admin1.mostrarInfo());
