import { InferenceClient } from "@huggingface/inference";
import * as fs from 'fs';
import dotenv from 'dotenv';
dotenv.config();


const client = new InferenceClient(process.env.HUGGINGFACEHUB_API_KEY);

const data = fs.readFileSync("./fluffy_grey_cat.jpg");
console.log(data);

// const output = await client.imageClassification({
//     data: await data.blob(),
//     model: "microsoft/resnet-50",
// });

// console.log(output);