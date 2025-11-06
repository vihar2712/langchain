import { CharacterTextSplitter } from "@langchain/textsplitters";
import { TextLoader } from "@langchain/classic/document_loaders/fs/text"

import { readFileSync } from "fs";

const loader = new TextLoader("./DocumentLoaders/cricket.txt");

const doc = await loader.load()

const splitter = new CharacterTextSplitter({
    separator: "\n",
    chunkSize: 100,
    chunkOverlap: 20
})

const texts = splitter.createDocuments([{ pageContent: doc }])

console.log(texts[0])