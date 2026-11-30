// Retorna uma saudação em pt-BR para o nome informado, identificando o sandbox.
function greet(name) {
  return `Ola, ${name}! Este e o vectorplane-squad-sandbox.`;
}

if (require.main === module) {
  console.log(greet(process.argv[2] || "mundo"));
}

module.exports = { greet };
