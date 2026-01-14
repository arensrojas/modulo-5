// 1. Email con espacios y mayúsculas
let email = "  juan@EMAIL.com  ";

// 2. Quitar espacios de los lados
email = email.trim();

// 3. Convertir a minúsculas
email = email.toLowerCase();

// 4. Verificar si incluye @
let tieneArroba = email.includes("@");

console.log("Email limpio:", email);
console.log("¿Incluye @?", tieneArroba);
