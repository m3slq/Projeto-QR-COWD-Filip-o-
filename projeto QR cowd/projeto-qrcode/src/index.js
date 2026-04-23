import prompt from "prompt";

import promptSchemaMain from "./prompts-schema/prompt-schema-main.js";

import createQRCode from "./services/qr-code/create.js";
import createPassword from "./services/password/create.js";
import calcularTaxaUSA from "./services/taxa-usa/taxa.js";

async function main() {
  prompt.get(promptSchemaMain, async (err, choose) => {
    if (err) console.log(err);

    if (choose.select == 1) await createQRCode();
    if (choose.select == 2) await createPassword();

    if (choose.select == 3) {
      const valor = await new Promise((resolve, reject) => {
        prompt.get(
          [
            {
              name: "valor",
              description: "Digite o valor do produto (USD):",
              required: true,
            },
          ],
          (err, result) => {
            if (err) reject(err);
            resolve(Number(result.valor));
          }
        );
      });

      const resultado = calcularTaxaUSA(valor);

      console.log("\n💰 Resultado da Taxa USA:");
      console.log(resultado);
    }
  });

  prompt.start();
}

main();