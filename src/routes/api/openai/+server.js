/** @type {import('./$types').RequestHandler} */

import { OpenAI } from 'openai';
import { OPENAI_API_KEY } from '$env/static/private';
import { error, json } from '@sveltejs/kit';

export const POST = async ({ request }) => {
	console.log('🚀 API Request received');

	const { messages } = await request.json();
	console.log(`📨 Received ${messages.length} messages in conversation`);
	console.log('📝 Last message:', messages[messages.length - 1]);

	const openai = new OpenAI({
		apiKey: OPENAI_API_KEY
	});
	console.log('🔑 OpenAI client initialized');

	try {
		// Create the input array for the API
		const input = messages.map((msg) => ({
			role: msg.sender === 'user' ? 'user' : 'assistant',
			content: msg.text
		}));
		console.log(
			'🔄 Transformed messages for OpenAI format:',
			input.map((msg) => `${msg.role}: ${msg.content.substring(0, 50)}...`)
		);

		console.log('📤 Sending request to OpenAI with vector store integration...');

		const response = await openai.responses.create({
			model: 'gpt-4o-mini',
			// input: input,
			input: input.map((msg) => msg.content).join('\n'),
			tools: [
				{
					type: 'file_search',
					vector_store_ids: ['vs_68544c65ba4081918a4f711ce630c732']
				}
			]
		});

		console.log('📥 Received response from OpenAI: ', response);

		const assistantMessage = response.output_text;
		console.log('🤖 Assistant response:', {
			messageLength: assistantMessage.length,
			preview: assistantMessage.substring(0, 100) + '...'
		});

		// Log any tool usage if present in the output array
		const toolCalls = response.output?.find((item) => item.type === 'file_search_call');
		if (toolCalls) {
			console.log('🔧 Tools used:', toolCalls);
		}

		return json(
			{
				text: assistantMessage,
				sender: 'assistant'
			},
			{ status: 200 }
		);
	} catch (e) {
		console.log('❌ Error occurred during API call');
		if (e.response) {
			console.log('🔍 API Error Details:', {
				status: e.response.status,
				data: e.response.data,
				headers: e.response.headers
			});
			return error({
				status: e.response.status,
				message: e.response.data.message || 'OpenAI API error'
			});
		} else {
			console.log('⚠️ Unhandled error:', {
				name: e.name,
				message: e.message,
				stack: e.stack
			});
			return error({
				status: 500,
				message: e.message || 'Unhandled server error'
			});
		}
	}
};
