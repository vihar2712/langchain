import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf"

const loader = new PDFLoader("./DocumentLoaders/dl-curriculum.pdf");

const docs = await loader.load();

// console.log(docs[0])
// for(const doc of docs){
//     console.log(doc.metadata)
// }

console.log(typeof(docs))

