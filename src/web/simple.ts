import * as vscode from 'vscode';

const CAT_PARTICIPANT_ID = 'chat-sample.cat';

interface ICatChatResult extends vscode.ChatResult {
	metadata: {
		command: string;
	}
}

export function registerSimpleParticipant(context: vscode.ExtensionContext) {
	// Define a Cat chat handler.
	const handler: vscode.ChatRequestHandler = async (request: vscode.ChatRequest, context: vscode.ChatContext, stream: vscode.ChatResponseStream, token: vscode.CancellationToken): Promise<ICatChatResult> => {
		stream.markdown("hi");
		return { metadata: { command: '' } };
	};

	const cat = vscode.chat.createChatParticipant(CAT_PARTICIPANT_ID, handler);

	context.subscriptions.push(cat);
}