#!/usr/bin/env node

// Simple Node.js CLI Calculator
// Supported operations:
//  - addition (add)
//  - subtraction (sub)
//  - multiplication (mul)
//  - division (div)

// Usage examples:
//   node src/calculator.js add 2 3    -> 5
//   node src/calculator.js sub 5 2    -> 3
//   node src/calculator.js mul 4 3    -> 12
//   node src/calculator.js div 8 2    -> 4
//   node src/calculator.js --help     -> show help

function printHelp() {
  console.log('Calculator CLI — supports: add, sub, mul, div');
  console.log('Usage: node src/calculator.js <command> <num1> <num2>');
  console.log('Commands:');
  console.log('  add <a> <b>   Add a + b');
  console.log('  sub <a> <b>   Subtract a - b');
  console.log('  mul <a> <b>   Multiply a * b');
  console.log('  div <a> <b>   Divide a / b (error on division by zero)');
}

function parseNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function main(argv) {
  if (argv.length === 0 || argv.includes('--help') || argv.includes('-h')) {
    printHelp();
    return;
  }

  const cmd = argv[0];
  if (argv.length < 3) {
    console.error('Error: command requires two numeric arguments.');
    printHelp();
    process.exit(1);
  }

  const a = parseNumber(argv[1]);
  const b = parseNumber(argv[2]);

  if (a === null || b === null) {
    console.error('Error: both arguments must be valid numbers.');
    process.exit(1);
  }

  let result;
  switch (cmd) {
    case 'add':
      result = a + b;
      break;
    case 'sub':
      result = a - b;
      break;
    case 'mul':
      result = a * b;
      break;
    case 'div':
      if (b === 0) {
        console.error('Error: division by zero');
        process.exit(1);
      }
      result = a / b;
      break;
    default:
      console.error(`Unknown command: ${cmd}`);
      printHelp();
      process.exit(1);
  }

  // Print numeric result only for easy scripting
  console.log(result);
}

// Execute when invoked directly
if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { main };
