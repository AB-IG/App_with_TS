# TypescriptV

A simple React + TypeScript starter project with an additional TypeScript exercise example.

## Project structure

- `src/main.tsx` - React entry point that bootstraps the app.
- `src/App.tsx` - Main React component.
- `src/vehicle.ts` - TypeScript exercise demonstrating an interface and class implementation.

## Exercise: Vehicle and Car

This project includes a TypeScript example that:

- Defines a `Vehicle` interface with:
  - `make: string`
  - `model: string`
  - `year: number`
  - `start(): void`
- Implements a `Car` class that implements the `Vehicle` interface.
- Uses a constructor to initialize `make`, `model`, and `year`.
- Implements `start()` to log `Car engine started`.
- Creates a `Car` instance and calls `start()` to verify the behavior.

## How to run the React app

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the local URL shown in the terminal to view the app.

## How to run the TypeScript exercise

To compile and run the standalone `vehicle.ts` example:

```bash
npx tsc --ignoreConfig src/vehicle.ts --module commonjs --target es2023 --outDir dist
node dist/vehicle.js
```

Expected output:

```bash
Car engine started
```

## Notes

- The project uses Vite and React with TypeScript.
- The `src/vehicle.ts` file is a standalone exercise and is not part of the React app bundle.
