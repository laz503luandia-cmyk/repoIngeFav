import readline from "node:readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
}); 

rl.question("Ingrese el nombre del producto: ", function(nombreProducto) {
    rl.question("Ingrese el precio unitario del producto: ", function(precio) {
        rl.question("Ingrese la cantidad comprada: ", function(cantidad) {

            const totalPagar = Number(precio) * Number(cantidad);

            console.log(`--- Detalle de su compra ---`);
            console.log(`Producto: ${nombreProducto}`);
            console.log(`Total a pagar: $${totalPagar}`);

            rl.close();
        });
    });
});