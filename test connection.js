import { GoogleGenerativeAI } from "@google/generative-ai";

// put your key directly here
const genAI = new GoogleGenerativeAI("AIzaSyCphcKBQe9tZOnXp4-CJnTFlmKUvpB_Cvw");

async function run() {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const result = await model.generateContent("Write a short bedtime story about a unicorn.");
  
  console.log("✅ Story:", result.response.text());
}

run();
