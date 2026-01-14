class Usuario {
  constructor(nombre, apellido, correo, direccion, activo) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.correo = correo;
    this.direccion = direccion;
    this.activo = activo;
  }

  mostrarInfo() {
    console.log(
      `--------------------
Nombre: ${this.nombre}
Apellido: ${this.apellido}
Correo: ${this.correo}
Dirección: ${this.direccion}
Activo: ${this.activo}`
    );
  }
}

// Instancias
const u1 = new Usuario("Ana", "Pérez", "ana@mail.com", "Av. Central 123", true);
const u2 = new Usuario(
  "Juan",
  "Gómez",
  "juan@mail.com",
  "Calle Norte 45",
  false
);
const u3 = new Usuario(
  "María",
  "López",
  "maria@mail.com",
  "Pasaje Sur 88",
  true
);
const u4 = new Usuario(
  "Pedro",
  "Rojas",
  "pedro@mail.com",
  "Los Álamos 321",
  true
);

// Mostrar información
u1.mostrarInfo();
u2.mostrarInfo();
u3.mostrarInfo();
u4.mostrarInfo();
