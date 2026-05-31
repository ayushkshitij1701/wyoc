import * as vscode from 'vscode';

export const cursorTracker = (editor: vscode.TextEditor|undefined) => {
    // check if there is no selection
    if (editor && editor.selection.isEmpty) {
      // the Position object gives you the line and character where the cursor is
      const position = editor.selection.active;
      vscode.window.showInformationMessage(`Line: ${position.line}, Character: ${position.character}`);
    }
    else {
        vscode.window.showInformationMessage('Please place the cursor somewhere in the file without selecting any text.');
    }
}

const suggestions = () => {
    
}