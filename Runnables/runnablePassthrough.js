//  a special runnable primitive that simply returns the input as output without modifying it.
import { PromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence, RunnableParallel, RunnablePassthrough, RunnableLambda } from "@langchain/core/runnables";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { ChatOpenAI } from '@langchain/openai';
import dotenv from 'dotenv';

dotenv.config();

const passthrough = new RunnablePassthrough();

console.log(await passthrough.invoke(45));

const prompt = PromptTemplate.fromTemplate("Tell me a joke about {topic}");

const model = new ChatOpenAI({});
const parser = new StringOutputParser();

const jokeChain = RunnableSequence.from([prompt, model, parser]);

const prompt2 = PromptTemplate.fromTemplate("Explain me the following joke : {joke}")

const parallelChain = RunnableParallel.from({
    'joke': new RunnablePassthrough(),
    'explaination': RunnableSequence.from([prompt2, model, parser])
})

const finalChain = RunnableSequence.from([{joke: jokeChain}, parallelChain])

const result = await finalChain.invoke({ "topic": "ML" })

console.log(result)