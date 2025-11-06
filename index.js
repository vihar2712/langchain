import dotenv from 'dotenv';
import { ChatOpenAI  } from '@langchain/openai';

dotenv.config();
const llm = new ChatOpenAI({
  model: "gpt-4o",
  temperature: 0.6,
})

const aiMsg = await llm.invoke([
  {
    role: "system",
    content: "You are a helpful assistant that translates English to Hindi. Translate the user sentence.",
  },
  {
    role: "user",
    content: "How are you?."
  },
])
console.log(aiMsg.content)


