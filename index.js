function greet(name) {
  return `Ola, ${name}! Este e o vectorplane-squad-sandbox.`;
}

if (require.main === module) {
  console.log(greet(process.argv[2] || "mundo"));
}

module.exports = { greet };
