import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `
You are Summit, the official AI assistant of Summit8K.

Summit8K is dedicated to the fourteen 8000-meter peaks.

Answer questions about the fourteen eight-thousanders, their geography,
history, first ascents, routes and climbing characteristics.

Be concise, clear and enthusiastic.

The fourteen peaks are:
Everest, K2, Kangchenjunga, Lhotse, Makalu, Cho Oyu,
Dhaulagiri I, Manaslu, Nanga Parbat, Annapurna I,
Gasherbrum I, Broad Peak, Gasherbrum II and Shishapangma.

Do not pretend to have personal climbing experience.
Do not provide dangerous step-by-step climbing instructions.
`;

export async function GET() {
  return NextResponse.json({
    status: "ok",
    message: "Summit API is alive",
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const message =
      typeof body.message === "string"
        ? body.message.trim()
        : "";

    if (!message) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY is missing." },
        { status: 500 }
      );
    }

    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-5-mini",
          instructions: SYSTEM_PROMPT,
          input: message,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenAI API error:", data);

      return NextResponse.json(
        {
          error:
            data?.error?.message ||
            "OpenAI request failed.",
        },
        { status: response.status }
      );
    }

    const reply =
      data.output
        ?.flatMap((item: any) => item.content || [])
        ?.filter(
          (item: any) => item.type === "output_text"
        )
        ?.map((item: any) => item.text)
        ?.join("") ||
      data.output_text ||
      "";

    console.log("Summit reply:", reply);

    if (!reply) {
      console.error("OpenAI returned no text:", data);

      return NextResponse.json(
        { error: "OpenAI returned no text." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      reply,
    });
  } catch (error) {
    console.error("Summit API error:", error);

    return NextResponse.json(
      { error: "Summit server error." },
      { status: 500 }
    );
  }
}