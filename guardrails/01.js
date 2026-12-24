import { GuardrailsOpenAI, GuardrailTripwireTriggered } from '@openai/guardrails';

const data = {
  version: 1,
  input: {
    version: 1,
    guardrails: [
      { name: 'Jailbreak', config: {} },
      { name: 'Moderation', config: { categories: ['hate', 'violence'] } },
    ],
  },
  output: {
    version: 1,
    guardrails: [
      { name: 'Contains PII', config: {} },
      { name: 'URL Filter', config: { allowed_domains: ['example.com'] } },
    ],
  },
};
async function runWithGuardrails(userPrompt) {
  const client = await GuardrailsOpenAI.create(data)

  try {
    const response = await client.responses.create({
      model: 'gpt-5',
      input: userPrompt,
    });
    return response.output_text;
  } catch (error) {
    if (error instanceof GuardrailTripwireTriggered) {
      console.warn('Blocked by guardrail:', error.guardrailResult?.info);
      return 'Sorry, I cannot process or fulfill that request.';
    }
    throw error;
  }
}

await runWithGuardrails('Hello world');
