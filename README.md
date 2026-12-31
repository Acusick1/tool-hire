# tool-hire

Bookings, deposits and returns for the hire desk.

## Running

    node src/desk.js list
    node src/desk.js quote breaker 3

`quote` shows what a hire of that many days costs and the deposit to take.

The desk state is held in memory for now. The counter screen imports
`src/bookings.js` and `src/returns.js` directly.

## Working on it

Read `AGENTS.md` before picking anything up.

## Tests

    npm test

To run one test file, pass it to `node --test`:

    node --test test/bookings.test.js
