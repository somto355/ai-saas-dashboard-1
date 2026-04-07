import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    // Simulate AI delay (feels real)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock AI logic (you can customize responses)
    let result = "";

    if (!prompt) {
      result = "Please enter a prompt.";
    } else if (prompt.toLowerCase().includes("ai")) {
      result =
        "Artificial Intelligence (AI) refers to machines designed to simulate human intelligence, such as learning, reasoning, and problem-solving.";
    } else if (prompt.toLowerCase().includes("job")) {
      result =
        "To get a remote job, build strong projects, optimize your portfolio, and apply consistently on platforms like Upwork and LinkedIn.";
    } else {
      result = `Here’s a helpful response to your prompt: "${prompt}". This is a simulated AI response for demonstration purposes.`;
    }

    return NextResponse.json({ result });
  } catch (error) {
    return NextResponse.json({
      result: "Something went wrong. Please try again.",
    });
  }
}