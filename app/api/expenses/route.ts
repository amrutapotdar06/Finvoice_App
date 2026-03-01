    
import clientPromise from "@/lib/mongo";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { userId, amount, category, description } = await req.json();
    const client = await clientPromise;
    const db = client.db();
    const result = await db.collection("expenses").insertOne({
      userId,
      amount,
      category,
      description,
      createdAt: new Date(),
    });
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: "Failed to add expense" }, { status: 500 });
  }
}
export async function GET(req: Request) {
  try {
    const userId = new URL(req.url).searchParams.get("userId");
    const client = await clientPromise;
    const db = client.db();
    const expenses = await db
      .collection("expenses")
      .find({ userId })
      .sort({ createdAt: -1 })
      .toArray();
    return NextResponse.json(expenses);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch expenses" }, { status: 500 });
  }
}
