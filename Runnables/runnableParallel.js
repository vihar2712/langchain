import { PromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence, RunnableParallel } from "@langchain/core/runnables";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { ChatOpenAI } from '@langchain/openai';
import dotenv from 'dotenv';

dotenv.config();

const prompt1 = PromptTemplate.fromTemplate(
    `Generate a linkedin post on topic: {topic}`
);
const prompt2 = PromptTemplate.fromTemplate(
    `Generate a satirical tweet on topic: {topic}`
);

const model = new ChatOpenAI({});
const parser = new StringOutputParser();

const chain = RunnableParallel.from({
    'linkedin': RunnableSequence.from([prompt1, model, parser]),
    'tweet': RunnableSequence.from([prompt2, model, parser])
});

const result = await chain.invoke({
    "topic": "Virat Kohli"
});

console.log(result);