let nombre = prompt("ingrese su nombre");
let edad = parseInt(prompt("ingrese su edad"));
let password = prompt("ingrese su contraseña"); 

if (nombre === "") { 
    console.log("el nombre no puede estar vacío");
}

else if (edad < 18) { 
    console.log("lo siento, debes ser mayor de edad");
} 
else if (password.length < 6) { 
    // (.length) sirve para contar las letras de un texto. en este caso, la contra
    console.log("contraseña inválida: debe tener al menos 6 caracteres");
} 
else {
    console.log("¡bienvenido al sistema!");
    console.log("datos del usuario: " + nombre + ", tiene " + edad + " años y su clave es: " + password);

    // cambio de la variable original 
    edad = edad + 10; 
    console.log("en 10 años, su edad será: " + edad);
}
