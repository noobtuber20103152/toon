import { OpenAI } from "openai";
// import users from "./nested.json" assert { type: "json" };
import users from "./flat.json" assert { type: "json" };
import { encode } from "@byjohann/toon";
const openai = new OpenAI({
    apiKey:''
});

async function main(query='') {
    console.log("User Query:", query);
    const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
            {
                role: "system",
                content: "You are a helpful assistant and resolving queries based on provided JSON data.",
            },
            {
                role: "user",
                content: `Here is the user data: ${encode(users)}. Please respond to the following query based on this data: ${query}`,
            },
        ],
    });

    console.log("Response:", response.choices[0].message.content);
    console.log("prompt_token: ", response.usage.prompt_tokens);
    console.log("completion_token: ", response.usage.completion_tokens);
    console.log("total_token: ", response.usage.total_tokens);
}

main("Who is Liam Harrison").catch((error) => {
    console.error("Error:", error);
});