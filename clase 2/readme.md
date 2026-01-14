Contexto:
Necesitamos gestionar usuarios con atributos básicos como nombre y correo. También debe
permitirse registrar administradores con permisos especiales.

Qué Haremos:
1. Crear clase Usuario con los atributos nombre y correo, un método mostrarInfo() que
muestre su información
2. Crear subclase Administrador que herede de usuario, pero que agregue un atributo “permiso”
de tipo booleano (true o false)
3. Sobrescribir método mostrarInfo() en Administrador para que muestre su estado de
permiso
4. Crear instancias de un usuario normal, un administrador y mostrar información en consola

Pasos:
Definir clase Usuario con su respectivo constructor y método mostrarInfo()
Crear clase Administrador, extiende de Usuario, agrega el atributo permiso
Sobrescribir mostrarInfo() en Administrador para mostrar el permiso
Instanciar objetos de ambas clases y llamar a mostrarInfo()