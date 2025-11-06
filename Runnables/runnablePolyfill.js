class Runnable {
    constructor() {
        if (this.constructor == Runnable) {
            throw new Error("Abstract classes can not be instantiated");
        }
    }

    invoke() {
    }
}

class NakliLLM extends Runnable {
    constructor() {
        super();
        console.log("LLM created");
    }

    invoke(prompt) {
        console.log("Prompt inside NakliLLM class: " + prompt);
        const responseList = ["Virat kohli is the king in all three formats", "Rohit Sharma is the most stylish player", "MS Dhoni is the GOAT captain"]
        return {
            content: responseList[Math.floor(Math.random() * (responseList.length))]
        }
    }

    predict(prompt) {
        const responseList = ["Virat kohli is the king in all three formats", "Rohit Sharma is the most stylish player", "MS Dhoni is the GOAT captain"]
        return {
            content: responseList[Math.floor(Math.random() * (responseList.length))]
        }
    }
}


class NakliPromptTemplate extends Runnable {
    template;
    inputVariables;
    constructor(template, inputVariables) {
        super();
        this.template = template;
        this.inputVariables = inputVariables;
    }

    invoke(inputDict) {
        for (const key in inputDict) {
            this.template = this.template.replace(`{${key}}`, inputDict[key]);
        }
        return this.template;
    }

    format(inputDict) {
        for (const key in inputDict) {
            this.template = this.template.replace(`{${key}}`, inputDict[key]);
        }
        return this.template;
    }
}

class RunnableConnector extends Runnable {
    runnableList;
    constructor(runnableList) {
        super();
        this.runnableList = runnableList;
    }

    invoke(inputData) {
        for (const runnable of this.runnableList) {
            inputData = runnable.invoke(inputData);
        }
        return inputData;
    }
}

class NakliStrOuputParser {
    constructor() {
    }

    invoke(result) {
        return result.content
    }
}

const llm = new NakliLLM();
const promptTemplate1 = new NakliPromptTemplate("Tell me a joke about {topic} in {language}", ["topic", "language"]);
const parser = new NakliStrOuputParser();

const chain = new RunnableConnector([promptTemplate1, llm, parser]);

const result = chain.invoke({ "topic": "ms dhoni", "language": "english" })

console.log(result);

const chain1 = new RunnableConnector([promptTemplate1, llm]);
const promptTemplate2 = new NakliPromptTemplate("Now Explain me the joke: {joke} in {length} sentences", ["joke", "length"]);

const finalChain = new RunnableConnector([chain1, promptTemplate2, llm, parser]);

const finalResult = finalChain.invoke({ "topic": "babar azam", "language": "urdu"});

console.log(finalResult)

