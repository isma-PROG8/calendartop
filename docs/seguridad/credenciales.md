# Contraseñas y credenciales

## Por qué nunca se guardan en texto plano

Guardar una contraseña en texto plano es guardarla tal cual la escribe el usuario. Es un error grave por varios motivos:

- **Si roban la base de datos, el atacante puede entrar en todas las cuentas** sin ningún esfuerzo.
- **El daño llega a otras webs.** Mucha gente repite contraseña, así que el atacante prueba los mismos datos en el correo, tiendas o bancos. Este ataque se llama *credential stuffing*.
- **No hace falta ni un robo.** Cualquiera con acceso a la base de datos, como un empleado, podría ver las contraseñas.

## La solución: guardar un hash

Un hash es el resultado de pasar la contraseña por una función que la convierte en un texto que no se parece a la original.

- Funciona en una sola dirección: del hash no se puede volver a la contraseña. Por eso no es lo mismo que cifrar, que sí se puede deshacer con una clave.
- La misma entrada da siempre el mismo resultado.

Al iniciar sesión se calcula el hash de la contraseña escrita y se compara con el guardado. Si coinciden, es correcta. Nadie necesita conocer la original.

## Qué es un salt

Con un hash simple quedan dos problemas:

- Dos usuarios con la misma contraseña tienen el mismo hash, así que al adivinar una se tienen las dos.
- Existen listas con los hashes de las contraseñas más usadas ya calculados.

El salt es un texto al azar, distinto para cada usuario, que se añade a la contraseña antes de calcular el hash. Así, dos contraseñas iguales dan hashes distintos y las listas precalculadas dejan de servir.

No es secreto: se guarda junto al hash, porque hace falta para repetir el cálculo al iniciar sesión.

## bcrypt y argon2

Son algoritmos de hash creados para contraseñas. Los dos usan un salt distinto para cada una y son lentos a propósito.

Para el usuario, que hace el cálculo una vez al entrar, una décima de segundo no se nota. Para un atacante que tiene que probar millones de contraseñas, supone días o años.

- **bcrypt:** es de 1999 y sigue siendo muy usado. Tiene un "coste" que se puede subir para que tarde más a medida que los ordenadores son más rápidos.
- **argon2:** es más moderno y ganó en 2015 un concurso internacional de algoritmos para contraseñas. Además de tiempo, exige mucha memoria, lo que dificulta atacar con tarjetas gráficas.

## Cómo se hace en CalendarTop

La aplicación no guarda contraseñas. Lo hace Firebase Authentication, que utiliza scrypt, un algoritmo del mismo tipo, con salt.

1. **Registro:** el formulario envía los datos a Firebase, que crea la cuenta y guarda el hash.
2. **Login:** NextAuth recibe el email y la contraseña en el servidor, dentro de la función `authorize`, y pregunta a Firebase si son correctos.
3. **Resultado:** si lo son, NextAuth crea la sesión. Si no, se muestra "Email o contraseña incorrectos", sin decir cuál falla, para no confirmar a un atacante qué emails tienen cuenta.

En producción, los datos viajan por HTTPS, que los cifra entre el navegador y el servidor.