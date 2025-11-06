import { PromptTemplate } from "@langchain/core/prompts";
import dotenv from 'dotenv';
import { ChatOpenAI } from '@langchain/openai';

dotenv.config();
const llm = new ChatOpenAI({
  model: "gpt-4o",
  temperature: 0.6,
})

const promptTemplate = PromptTemplate.fromTemplate(
  "Tell me a joke about {topic}"
)

const chain = promptTemplate.pipe(llm)

const response = await chain.invoke({ topic: "cats" });

console.log(response.content)
console.log(chain.getGraph().drawMermaid())