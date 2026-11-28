import { createInterface } from "node:readline/promises";
import { merge } from "./merge.js";

const rl = createInterface({ input: process.stdin, output: process.stdout });

const array1 = JSON.parse(await rl.question("Array 1 (ascending): "));
const array2 = JSON.parse(await rl.question("Array 2 (descending): "));
const array3 = JSON.parse(await rl.question("Array 3 (ascending): "));

rl.close();

const result = merge(array1, array2, array3);
console.log("result:", JSON.stringify(result));