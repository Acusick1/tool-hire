import { TOOLS, toolByCode } from './catalogue.js';
import { hireCharge } from './legacy-pricing.js';
import { pounds } from './money.js';

const [command, code, days] = process.argv.slice(2);

if (command === 'list') {
  for (const tool of TOOLS) {
    console.log(`${tool.code.padEnd(8)} ${tool.name.padEnd(18)} ${pounds(tool.dayRate)}/day  x${tool.stock}`);
  }
  const items = TOOLS.reduce((sum, tool) => sum + tool.stock, 0);
  console.log(`${TOOLS.length} tools, ${items} items`);
} else if (command === 'quote' && Number(days) >= 1) {
  const tool = toolByCode(code);
  console.log(`Hire:    ${pounds(hireCharge(tool.dayRate, Number(days)))}`);
  console.log(`Deposit: ${pounds(tool.deposit)}`);
} else {
  console.error('usage: list | quote <tool> <days>');
  process.exitCode = 2;
}
