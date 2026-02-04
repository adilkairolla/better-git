# Better Git (VS Code Extension)

This repo is a simple VS Code extension scaffold. It registers one command that shows a toast: `Hello from Better Git!`.

## Prerequisites

- VS Code (1.85+)
- Bun (as configured in `package.json`)

## Install Dependencies

```bash
bun install
```

## Build the Extension

```bash
bun run compile
```

## Run in VS Code (Extension Development Host)

1. Open this repo folder in VS Code.
2. Press `F5` (or run `Run > Start Debugging`).
3. A new **Extension Development Host** window opens.
4. In that new window, open the Command Palette (`Cmd+Shift+P` on macOS, `Ctrl+Shift+P` on Windows/Linux).
5. Run the command `Better Git: Hello`.
6. You should see a notification: `Hello from Better Git!`.

## Where the Command Is Defined

- Command ID: `betterGit.hello`
- Contributes entry: `package.json`
- Implementation: `src/extension.ts`

## Troubleshooting

- If the command does not appear, ensure the extension host window is focused and that the project compiled successfully.
- If you change `src/extension.ts`, run `bun run compile` again or use `bun run watch` for incremental builds.
