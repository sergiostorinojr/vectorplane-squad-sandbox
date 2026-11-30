// Retorna uma mensagem de saudação em português para o nome informado.
function greet(name) {
  return `Ola, ${name}! Este e o vectorplane-squad-sandbox.`;
}

if (require.main === module) {
  console.log(greet(process.argv[2] || "mundo"));
}

module.exports = { greet };
