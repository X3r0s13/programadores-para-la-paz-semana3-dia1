const mensaje = "Noticia en redes sociales"
let revisarFuente = false
let compararInformacion = true

console.log("Pasos para evitar la desinformación")
console.log("Mensaje recibido", mensaje)

if (revisarFuente === true && compararInformacion === true) {
  console.log("La información fue revisada correctamente.")
  console.log("Se puede compartir con responsabilidad.")
} else {
  console.log("La información necesita más revisión.")
  console.log("No debe compartirse todavía.")
}
