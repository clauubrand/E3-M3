function calcularPropina(monto, porcentaje) {
    const propina = monto * (porcentaje / 100);
    return propina;
}
const cuenta = parseInt(prompt("Ingrese el monto de la cuenta:"));
const porcentajeUsuario = parseInt (prompt("Ingrese el porcentaje de propina que desea dejar Ej: 10"));

const montoPropina = calcularPropina(cuenta, porcentajeUsuario);

const totalCuenta = cuenta + montoPropina;

console.log("--- Detalles de la cuenta ---");
console.log(`Monto de la cuenta: ${cuenta}`);
console.log(`Propina (${porcentajeUsuario}%): ${montoPropina}`);
console.log(`Total a pagar: ${totalCuenta}`);