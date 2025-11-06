import { OpenAIEmbeddings } from "@langchain/openai";
import dotenv from "dotenv";

dotenv.config();

const embeddings = new OpenAIEmbeddings({
    model: "text-embedding-3-small"
});

const result = await embeddings.embedQuery("Hello, world!");

console.log(result);