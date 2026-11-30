// Retorna uma saudacao em pt-BR para o nome informado, mencionando o vectorplane-squad-sandbox.
function greet(name) {
  return `Ola, ${name}! Este e o vectorplane-squad-sandbox.`;
}

if (require.main === module) {
  console.log(greet(process.argv[2] || "mundo"));
}

module.exports = { greet };
