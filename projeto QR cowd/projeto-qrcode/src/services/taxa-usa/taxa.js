export default function calcularTaxaUSA(valorProduto) {
  const taxaImportacao = 0.08; // 8%
  const taxaEnvio = 15; // taxa fixa

  if (!valorProduto || valorProduto <= 0) {
    throw new Error("Valor do produto inválido");
  }

  const imposto = valorProduto * taxaImportacao;
  const valorFinal = valorProduto + imposto + taxaEnvio;

  // formatador de moeda (USD)
  const formatar = (valor) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(valor);

  return {
    valorProduto: formatar(valorProduto),
    imposto: formatar(imposto),
    taxaEnvio: formatar(taxaEnvio),
    valorFinal: formatar(valorFinal),
  };
}