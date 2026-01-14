class Figura {
  calcularArea() {
    return 0;
  }
}

class Circulo extends Figura {
  constructor(radio) {
    // Super es necesario para llamar al constructor de la clase padre
    // En JS es obligatorio cuando una clase hija define su propio constructor, permite inicializar correctamente la cadena de herencia
    super();
    this.radio = radio;
  }

  calcularArea() {
    return Math.PI * this.radio ** 2;
  }
}

class Cuadrado extends Figura {
  constructor(lado) {
    super();
    this.lado = lado;
  }

  calcularArea() {
    return this.lado * this.lado;
  }
}

class Rectangulo extends Figura {
  constructor(base, altura) {
    super();
    this.base = base;
    this.altura = altura;
  }

  calcularArea() {
    return this.base * this.altura;
  }
}

const circulo1 = new Circulo(4);
const rectangulo1 = new Rectangulo(5, 7);
const cuadrado1 = new Cuadrado(10);

console.log(circulo1.calcularArea());
console.log(rectangulo1.calcularArea());
console.log(cuadrado1.calcularArea());
