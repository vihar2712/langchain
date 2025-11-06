import { HumanMessage, AIMessage, SystemMessage } from "@langchain/core/messages";
import { ChatOpenAI } from "@langchain/openai";
import dotenv from "dotenv";

dotenv.config();

const llm = new ChatOpenAI({
    model: "gpt-4o",
    temperature: 0.6,
})

const messages = [new SystemMessage("You are a cricket expert"), new HumanMessage("Give me all the fielding positions in the off side of a batsman")];

const response = await llm.invoke(messages);

console.log(response)