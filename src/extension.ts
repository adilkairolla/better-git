import * as vscode from "vscode";

const ACTIVITY_VIEW_ID = "betterGit.activityView";
const PANEL_VIEW_ID = "betterGit.panelView";
const PANEL_CONTAINER_ID = "betterGitPanel";

class ActivityViewProvider implements vscode.WebviewViewProvider {
  resolveWebviewView(view: vscode.WebviewView): void {
    view.webview.options = { enableScripts: false };
    view.webview.html = activityHtml();

    void vscode.commands.executeCommand("betterGit.openPanel");
  }
}

class PanelViewProvider implements vscode.WebviewViewProvider {
  private view?: vscode.WebviewView;

  resolveWebviewView(view: vscode.WebviewView): void {
    this.view = view;
    view.webview.options = { enableScripts: false };
    view.webview.html = panelHtml();
  }

  show(): void {
    if (this.view) {
      this.view.show?.(true);
    }
  }
}

export function activate(context: vscode.ExtensionContext) {
  const panelProvider = new PanelViewProvider();
  const activityProvider = new ActivityViewProvider();

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(
      ACTIVITY_VIEW_ID,
      activityProvider
    ),
    vscode.window.registerWebviewViewProvider(PANEL_VIEW_ID, panelProvider)
  );

  const openPanel = vscode.commands.registerCommand(
    "betterGit.openPanel",
    async () => {
      await vscode.commands.executeCommand(
        `workbench.view.extension.${PANEL_CONTAINER_ID}`
      );
      panelProvider.show();
    }
  );

  const hello = vscode.commands.registerCommand("betterGit.hello", () => {
    vscode.window.showInformationMessage("Hello from Better Git!");
  });

  context.subscriptions.push(openPanel, hello);
}

export function deactivate() {}

function activityHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Better Git</title>
    <style>
      body {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        padding: 12px;
      }
      .hint {
        opacity: 0.8;
      }
    </style>
  </head>
  <body>
    <div class="hint">Opening panel...</div>
  </body>
</html>`;
}

function panelHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Hello</title>
    <style>
      body {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        padding: 16px;
      }
      h1 {
        margin: 0 0 8px 0;
      }
    </style>
  </head>
  <body>
    <h1>Hello World</h1>
    <div>This panel is rendered by Better Git.</div>
  </body>
</html>`;
}
