import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import YogaClass from "@/models/YogaClass";

// GET: Fetch all classes
export async function GET() {
  try {
    await connectToDatabase();
    const classes = await YogaClass.find({}).sort({ createdAt: -1 });
    return NextResponse.json(classes);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch classes" }, { status: 500 });
  }
}

// POST: Add a new class
export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const newClass = await YogaClass.create(body);
    return NextResponse.json({ message: "Class added!", yogaClass: newClass }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to add class" }, { status: 500 });
  }
}