const replies = [
  "That's an interesting question. Let me think about that.",
  "I understand what you're asking. Here's my perspective on it.",
  "Great point! Here's what I know about that topic.",
  "I'd be happy to help with that. Could you tell me more?",
  "Based on what you've shared, here's my take on it.",
];

export async function getBotReply(userMessage: string): Promise<string> {
  await new Promise(r => setTimeout(r, 800 + Math.random() * 600));
  const index = Math.abs(userMessage.length) % replies.length;
  return replies[index];
}
