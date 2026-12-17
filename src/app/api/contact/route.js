import { NextResponse } from "next/server";

let messages = [];

export async function GET() {
  return NextResponse.json(messages);
}

export async function POST(request) {
  const body = await request.json();
  const newMsg = { id: Date.now(), ...body };
  messages.push(newMsg);
  return NextResponse.json(newMsg, { status: 201 });
}

export async function DELETE(request) {
  const { id } = await request.json();
  messages = messages.filter((item) => item.id !== id);
  return NextResponse.json({ deleted: true });
}
