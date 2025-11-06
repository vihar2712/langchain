import { OpenAIEmbeddings } from "@langchain/openai";
import dotenv from "dotenv";

dotenv.config();

const embeddings = new OpenAIEmbeddings({
    model: "text-embedding-3-small",
    dimensions: 32
});

const documents = ["Delhi is capital of India", "Paris is capital of France", "Washington is capital of USA", "Kolkata is capital of West Bengal"]

const result = await embeddings.embedDocuments(documents);

console.log(result);