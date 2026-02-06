import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Product from "@/models/Product";

// 1. GET ALL PRODUCTS
export async function GET() {
  try {
    await connectToDatabase();
    const products = await Product.find({});
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

// 2. CREATE NEW PRODUCT
export async function POST(request: Request) {
  try {
    await connectToDatabase();
    
    // Get the data from the Admin Form
    const body = await request.json();
    
    // Save it to the database (including ingredients!)
    const newProduct = await Product.create(body);

    return NextResponse.json({ message: "Product Created", product: newProduct }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}