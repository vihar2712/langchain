import { InferenceClient } from '@huggingface/inference';
import dotenv from 'dotenv';
dotenv.config();

const client = new InferenceClient(process.env.HUGGINGFACEHUB_API_KEY);

const chatCompletion = await client.chatCompletion({
    provider: "hf-inference",
    model: "katanemo/Arch-Router-1.5B",
    messages: [
        {
            role: "user",
            content: "What is the capital of France?",
        },
    ],
});

console.log(chatCompletion.choices[0].message);