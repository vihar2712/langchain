import { PromptTemplate } from "@langchain/core/prompts";
import dotenv from 'dotenv';
import { ChatOpenAI  } from '@langchain/openai';

dotenv.config();
const llm = new ChatOpenAI({
  model: "gpt-4o",
  temperature: 0.6,
})

const promptTemplate = PromptTemplate.fromTemplate(
    "Tell me a joke about {topic}"
);

const prompt = await promptTemplate.invoke({ topic: "cricket" });


console.log(prompt.value)

const result = await llm.invoke(prompt);

console.log(result.content);
