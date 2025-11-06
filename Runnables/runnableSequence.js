import { PromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { ChatOpenAI } from '@langchain/openai';
import dotenv from 'dotenv';

dotenv.config();

const prompt1 = PromptTemplate.fromTemplate(
    `What is the city {person} is from? Only respond with the name of the city.`
);
const prompt2 = PromptTemplate.fromTemplate(
    `What city is the closest to the city {city} in? What is the distance between {city} and {destination}? Respond in {language}.`
);

const model = new ChatOpenAI({});

const chain = prompt1.pipe(model).pipe(new StringOutputParser());

const combinedChain = RunnableSequence.from([
    {
        city: chain,
        language: (input) => input.language2,
        destination: function() {
            console.log(arguments);
            return "Raleigh";
        }
    },
    prompt2,
    model,
    new StringOutputParser(),
]);

const result = await combinedChain.invoke({
    person: "Barack Obama (Former President of America)",
    language2: "English",
});

console.log(result);
