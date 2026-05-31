// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import { cursorTracker } from './CursorTracker';


let isTaskRunning = false;
// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
	isTaskRunning = true;

	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	console.log('Congratulations, your extension "wyoc" is now active!');
    // 1. Check position immediately on startup
    cursorTracker(vscode.window.activeTextEditor);

	    // 2. Listen for cursor position changes
    const cursorListener = vscode.window.onDidChangeTextEditorSelection((event) => {
        // Pass the editor where the cursor moved
        cursorTracker(event.textEditor);
    });

    // 3. Listen for switching between different files/editors
    const editorListener = vscode.window.onDidChangeActiveTextEditor((editor) => {
        cursorTracker(editor);
    });


	// The command has been defined in the package.json file
	// Now provide the implementation of the command with registerCommand
	// The commandId parameter must match the command field in package.json
	const disposable = vscode.commands.registerCommand('wyoc.start', () => {
		// The code you place here will be executed every time your command is executed
		// Display a message box to the user
		vscode.window.showInformationMessage('Hello World from WYOC!');
	});

	context.subscriptions.push(cursorListener, editorListener, disposable);
}

// This method is called when your extension is deactivated
export function deactivate(): Thenable<any> {
	return new Promise<void>((resolve) => {
        
        // Polling mechanism to check your custom condition
        const checkInterval = setInterval(() => {
            
            if (!isTaskRunning) {
                console.log('Condition met! Extension is now closing safely.');
                clearInterval(checkInterval);
                resolve(); // Tells VS Code the extension can now die
            } else {
                console.log('Condition not met yet. Keeping extension active...');
                // Example: Trigger your cleanup logic here if needed
                isTaskRunning = false; // Simulate task completion for next check
            }
            
        }, 500); // Checks every 500ms
    });
}
