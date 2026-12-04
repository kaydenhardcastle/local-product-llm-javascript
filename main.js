import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { loadProducts } from "./productSearch.js";
import { askLlm } from "./llm.js";

async function main() {
  const products = loadProducts();

  console.log("================================");
  console.log(" LOCAL PRODUCT ASSISTANT");
  console.log("================================");

  const rl = readline.createInterface({ input, output });

  // Exit cleanly if input closes (Ctrl+C / Ctrl+D or end of piped input).
  let closed = false;
  rl.on("close", () => {
    closed = true;
  });

  while (!closed) {
    let question;
    try {
      question = await rl.question("\nAsk a product question (or exit): ");
    } catch {
      break;
    }

    // Strip whitespace and any byte-order mark from piped input.
    question = question.replace(/^﻿/, "").trim();

    if (["exit", "quit"].includes(question.toLowerCase())) {
      break;
    }

    const answer = await askLlm(question, products);

    console.log("\nAssistant:");
    console.log(answer);

    if (closed) {
      break;
    }
  }

  rl.close();
}

main();
