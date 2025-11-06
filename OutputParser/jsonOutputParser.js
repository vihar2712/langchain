import dotenv from 'dotenv';
import { PromptTemplate } from "@langchain/core/prompts";
import { ChatOpenAI } from '@langchain/openai';
import { StringOutputParser } from "@langchain/core/output_parsers";

dotenv.config();

const llm = new ChatOpenAI({
    model: "gpt-4o",
    temperature: 0.6,
})

const prompt1 = PromptTemplate.fromTemplate("I want to open an {cuisine} restaurant. Suggest a fancy name for this.")

const prompt2 = PromptTemplate.fromTemplate("Give me 10 menu items for {restaurant} restaurant ")

const parser = new StringOutputParser();

const chain1 = prompt1.pipe(llm).pipe(parser).pipe(prompt2).pipe(llm).pipe(parser);

const response = await chain1.invoke({
    cuisine: "American"
})

console.log(response);