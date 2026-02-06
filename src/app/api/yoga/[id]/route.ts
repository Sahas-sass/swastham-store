import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import YogaClass from "@/models/YogaClass";

type Props = {
  params: Promise<{ id: string }>;
};

export async function DELETE(request: Request, props: Props) {
  try {
    const params = await props.params;
    await connectToDatabase();
    await YogaClass.findByIdAndDelete(params.id);
    return NextResponse.json({ message: "Class deleted" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}