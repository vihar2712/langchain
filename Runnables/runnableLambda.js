import { ChatOpenAI } from '@langchain/openai';
import { PromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence, RunnableParallel, RunnablePassthrough, RunnableLambda } from "@langchain/core/runnables";
import { StringOutputParser } from "@langchain/core/output_parsers";
import dotenv from 'dotenv';

dotenv.config();

const prompt = PromptTemplate.fromTemplate("Tell me a joke about {topic}");

const model = new ChatOpenAI({});
const parser = new StringOutputParser();

function wordCounter(text) {
    console.log(text);
    return text.split(" ").length;
}

const jokeChain = RunnableSequence.from([prompt, model, parser]);
const parallelChain = RunnableParallel.from({
    'joke': new RunnablePassthrough(),
    'wordCount': RunnableLambda.from(wordCounter)
})

const finalChain = RunnableSequence.from([jokeChain, parallelChain]);

const result = await finalChain.invoke({ "topic": "MS Dhoni" })

console.log(result)