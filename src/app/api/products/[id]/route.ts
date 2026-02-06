import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Product from "@/models/Product";

// Define Props for Next.js 15
type Props = {
  params: Promise<{ id: string }>;
};

// 1. GET: Find a single product (For Details Page)
export async function GET(request: Request, props: Props) {
  try {
    const params = await props.params; // Fix for Next.js 15
    await connectToDatabase();
    
    const product = await Product.findById(params.id);

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// 2. DELETE: Remove a product (For Admin Page)
export async function DELETE(request: Request, props: Props) {
  try {
    const params = await props.params; // Fix for Next.js 15
    await connectToDatabase();

    const deletedProduct = await Product.findByIdAndDelete(params.id);

    if (!deletedProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Product deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}