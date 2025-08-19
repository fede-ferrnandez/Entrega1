
alert("Bienvenido a mi tienda online.")

let carrito = [];

function agregarAlCarrito(){

    let entrada;

    do {
        entrada = prompt("Ingrese producto para agregar al carrito. Escriba 'salir' para terminar");

        if(entrada !== "salir"){
            carrito.push(entrada);
        }

    }while(entrada !== "salir");
}


function mostrarCarrito(){
    console.log("Tu carrito es el siguiente:")
    for(let i=0; i<carrito.length; i++){
        console.log(`Producto ${i+1}: ${carrito[i]}`);
    }

    if(carrito.length>0){
        alert("Tu compra se esta procesando....");
        alert("Gracias por tu compra! Que lo disfrutes.");
    } 
    else alert("Tu carrito esta vacio.");
}

agregarAlCarrito();
mostrarCarrito();
