import * as vscode from 'vscode';
import { getAIInsight } from './AIConfigs';

export const cursorTracker = async (editor: vscode.TextEditor|undefined) => {
    // check if there is no selection
    if (editor && editor.selection.isEmpty) {
      // the Position object gives you the line and character where the cursor is
      const position = editor.selection.active;
      const aiInsight = await getAIInsight();
      vscode.window.showInformationMessage(`Line: ${position.line}, Character: ${position.character} - AI Insight: ${aiInsight}`);
    }
    else {
        vscode.window.showInformationMessage('Please place the cursor somewhere in the file without selecting any text.');
    }
}