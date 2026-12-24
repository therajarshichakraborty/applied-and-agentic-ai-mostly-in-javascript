import { Guard, Validators } from '@guardrails-ai/core';

async function validateText(llmOutput) {
  const guard = await Guard.fromString([
    await Validators.ValidLength(1, 100, 'exception'),
  ]);

  const outcome = await guard.parse(llmOutput);

  if (!outcome.validationPassed) {
    throw new Error('Output failed guardrail validation');
  }

  return outcome.validatedOutput;
}


await validateText("Hello World")