import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText } from 'ai'


const google = createGoogleGenerativeAI({
    apiKey : process.env.GEMINI_API_KEY! as string ,
})


export async function generateGeminiText( promptText : string )  {

    try {
        const { text } = await generateText({
            model : google('gemini-2.5-flash'),
            prompt : promptText ,
        })

        return text ;
    } catch (error) {
        console.error(error)
    }
} 