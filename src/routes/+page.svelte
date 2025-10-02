<script>
	import { afterUpdate } from 'svelte';
	let messages = [];
	let newMessage = '';
	let isLoading = false;
	let chatContainer; // Reference to the chat container

	// Auto-scroll to bottom whenever messages update
	afterUpdate(() => {
		if (chatContainer) {
			chatContainer.scrollTop = chatContainer.scrollHeight;
		}
	});

	async function handleSubmit() {
		if (newMessage.trim()) {
			// Add user message to the chat
			messages = [...messages, { text: newMessage, sender: 'user' }];
			const userMessage = newMessage;
			newMessage = '';
			isLoading = true;

			try {
				const response = await fetch('/api/openai', {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json'
					},
					body: JSON.stringify({
						messages: messages
					})
				});

				if (!response.ok) {
					throw new Error('Failed to get response');
				}

				const data = await response.json();
				messages = [...messages, data];
			} catch (error) {
				console.error('Error:', error);
				messages = [
					...messages,
					{ text: 'Sorry, something went wrong. Please try again.', sender: 'assistant' }
				];
			} finally {
				isLoading = false;
			}
		}
	}
</script>

<div class="flex h-screen flex-col bg-gray-50">
	<!-- Chat container -->
	<div class="flex min-h-screen w-full items-center justify-center">
		<div
			class="flex h-screen w-full flex-col overflow-hidden rounded-lg bg-white shadow-lg md:h-1/2 md:w-1/2"
		>
			<div bind:this={chatContainer} class="flex-1 overflow-y-auto p-4">
				<div class="space-y-4">
					{#each messages as message}
						<div class={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
							<div
								class={`max-w-sm rounded-lg p-4 ${
									message.sender === 'user'
										? 'rounded-br-none bg-gray-200 text-gray-900'
										: 'rounded-bl-none border border-gray-200 bg-white text-gray-900'
								}`}
							>
								{message.text}
							</div>
						</div>
					{/each}
					{#if isLoading}
						<div class="flex justify-start">
							<div
								class="max-w-sm rounded-lg rounded-bl-none border border-gray-200 bg-white p-4 text-gray-900"
							>
								<div class="flex items-center space-x-2">
									<div class="h-2 w-2 animate-bounce rounded-full bg-gray-400"></div>
									<div
										class="h-2 w-2 animate-bounce rounded-full bg-gray-400"
										style="animation-delay: 0.2s"
									></div>
									<div
										class="h-2 w-2 animate-bounce rounded-full bg-gray-400"
										style="animation-delay: 0.4s"
									></div>
								</div>
							</div>
						</div>
					{/if}
				</div>
			</div>

			<!-- Message input form -->
			<div class="border-t border-gray-100 bg-white p-4">
				<form on:submit|preventDefault={handleSubmit} class="flex gap-2">
					<input
						type="text"
						bind:value={newMessage}
						placeholder="Type your message..."
						class="text-primary flex-1 rounded-full border border-gray-200 px-4 py-2 focus:border-gray-400 focus:outline-none"
					/>
					<button
						type="submit"
						class="rounded-full bg-gray-200 px-6 py-2 text-gray-900 hover:bg-gray-300 focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 focus:outline-none"
					>
						Send
					</button>
				</form>
			</div>
		</div>
	</div>
</div>
