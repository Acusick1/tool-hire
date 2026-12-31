import { TOOLS, toolByCode } from './catalogue.js';
import { hireCharge } from './legacy-pricing.js';
import { pounds } from './money.js';

const [command, code, daysArg] = process.argv.slice(2);
const days = Number(daysArg);

if (command === 'list') {
  for (const tool of TOOLS) {
    console.log(`${tool.code.padEnd(8)} ${tool.name.padEnd(18)} ${pounds(tool.dayRate)}/day  x${tool.stock}`);
  }
} else if (command === 'quote' && days > 0 && !Number.isInteger(days)) {
  console.error(`Hire is by the whole day: ${daysArg} is not a whole number of days. Give a whole number, such as 2.`);
  process.exitCode = 1;
} else if (command === 'quote' && days >= 1) {
  const tool = toolByCode(code);
  console.log(`Hire:    ${pounds(hireCharge(tool.dayRate, days))}`);
  console.log(`Deposit: ${pounds(tool.deposit)}`);
} else {
  console.error('usage: list | quote <tool> <days>');
  process.exitCode = 2;
}
