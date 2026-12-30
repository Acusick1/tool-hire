export const TOOLS = [
  { code: 'breaker', name: 'Electric breaker', dayRate: 3800, deposit: 10000, stock: 2 },
  { code: 'mixer', name: 'Cement mixer', dayRate: 2200, deposit: 6000, stock: 3 },
  { code: 'tower', name: 'Scaffold tower', dayRate: 4500, deposit: 15000, stock: 1 },
  { code: 'sander', name: 'Floor sander', dayRate: 3100, deposit: 8000, stock: 2 },
];

export function toolByCode(code) {
  const tool = TOOLS.find((t) => t.code === code);
  if (!tool) throw new Error(`Unknown tool: ${code}`);
  return tool;
}
