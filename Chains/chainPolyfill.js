class NakliLLM {
    constructor() {
        console.log("LLM created");
    }

    predict(prompt) {
        const responseList = ["Virat kohli is the king in all three formats", "Rohit Sharma is the most stylish player", "MS Dhoni is the GOAT captain"]
        return {

            'response': responseList[Math.floor(Math.random() * (responseList.length))]
        }
    }
}

const llm = new NakliLLM();
const result = llm.predict("Who is the GOAT?");
// console.log(result);


class NakliPromptTemplate {
    template;
    inputVariables;
    constructor(template, inputVariables) {
        this.template = template;
        this.inputVariables = inputVariables;
    }

    format(inputDict) {
        for (const key in inputDict) {
            this.template = this.template.replace(`{${key}}`, inputDict[key]);
        }
        return this.template;
    }
}
const template = "Tell me a joke about {topic} in {language}";
const inputVariables = ['topic', 'language'];
const inputDict = { "topic": "frogs", "language": "English" }
const prompt = new NakliPromptTemplate(template, inputVariables);
// prompt.format(inputDict)

// console.log(prompt.template)

class NakliLLMChain {
    llm;
    prompt;
    constructor(llm, prompt) {
        this.llm = llm;
        this.prompt = prompt;
    }

    run(inputDict) {
        const finalPrompt = this.prompt.format(inputDict);
        console.log(finalPrompt);
        const result = this.llm.predict(finalPrompt);
        return result['response'];
    }
}

const chain = new NakliLLMChain(llm, prompt);
const chainResult = chain.run(inputDict);

console.log(chainResult)