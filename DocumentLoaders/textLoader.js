import { PromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { ChatOpenAI } from '@langchain/openai';
import dotenv from 'dotenv';
import { TextLoader } from "@langchain/classic/document_loaders/fs/text"

dotenv.config();

const loader = new TextLoader("./DocumentLoaders/cricket.txt");

const docs = await loader.load()
// console.log(docs[0])

const llm = new ChatOpenAI();

const prompt = PromptTemplate.fromTemplate("Give me a 3 line summary of the poem: {poem}");

const parser = new StringOutputParser();

const chain = prompt.pipe(llm).pipe(parser);

const result = await chain.invoke({ "poem": docs[0].pageContent });

console.log(result);