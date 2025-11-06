import { cosineSimilarity } from "@langchain/core/utils/math";
import { OpenAIEmbeddings } from "@langchain/openai";
import dotenv from "dotenv";

dotenv.config();

const embeddings = new OpenAIEmbeddings({
    model: "text-embedding-3-small",
    dimensions: 32
});

const documents = ["Delhi is capital of India", "Paris is capital of France", "Washington is capital of USA", "Kolkata is capital of West Bengal"]

const embedDocs = await embeddings.embedDocuments(documents);

// console.log(embedDocs);

const query = "tell me about Donald Trump"

const queryEmbedding = await embeddings.embedQuery(query);

const similarity = cosineSimilarity([queryEmbedding], embedDocs)[0].map((val, index) => [index, val]).sort((a, b) => b[1] - a[1])[0];

console.log(query);
console.log(documents[similarity[0]]);
console.log("similarity between query and doc is ", similarity[1]);