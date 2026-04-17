// app/api/reviews/route.ts
// Production-ready REST API for reviews using MongoDB Atlas

import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongoClient";
import { ObjectId } from "mongodb";

// ─── GET /api/reviews?productId=1 ────────────────────────────────────────────
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId");

    const db = await getDb();
    const collection = db.collection("reviews");

    const query = productId ? { product_id: parseInt(productId) } : {};

    const reviews = await collection
      .find(query)
      .sort({ date: -1 })
      .toArray();

    const formattedReviews = reviews.map(({ _id, ...rest }) => ({
      id: _id.toString(),
      ...rest,
    }));

    return NextResponse.json({ success: true, data: formattedReviews });
  } catch (error) {
    console.error("GET /api/reviews error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch reviews" },
      { status: 500 }
    );
  }
}

// ─── POST /api/reviews ────────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { customer_name, email, rating, comment, location, product_id } = body;

    // Validation — only name, email, rating are required
    if (!customer_name?.trim()) {
      return NextResponse.json(
        { success: false, error: "Name is required" },
        { status: 400 }
      );
    }
    if (!email?.trim() || !/\S+@\S+\.\S+/.test(email)) {
      return NextResponse.json(
        { success: false, error: "Valid email is required" },
        { status: 400 }
      );
    }
    if (!rating || rating < 1 || rating > 5) {
      return NextResponse.json(
        { success: false, error: "Rating must be between 1 and 5" },
        { status: 400 }
      );
    }
    // comment and location are optional — no validation needed

    const db = await getDb();
    const collection = db.collection("reviews");

    const newReview = {
      customer_name: customer_name.trim(),
      email: email.trim().toLowerCase(),
      rating: Number(rating),
      comment: comment?.trim() || "",
      location: location?.trim() || "",
      product_id: product_id ? Number(product_id) : null,
      date: new Date().toISOString(),
      verified: false,
    };

    const result = await collection.insertOne(newReview);

    const insertedReview = {
      id: result.insertedId.toString(),
      ...newReview,
    };

    return NextResponse.json(
      { success: true, data: insertedReview },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/reviews error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to submit review" },
      { status: 500 }
    );
  }
}

// ─── DELETE /api/reviews?id=abc123 ───────────────────────────────────────────
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Review ID is required" },
        { status: 400 }
      );
    }

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: "Invalid review ID format" },
        { status: 400 }
      );
    }

    const db = await getDb();
    const collection = db.collection("reviews");

    const result = await collection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { success: false, error: "Review not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, message: "Review deleted" });
  } catch (error) {
    console.error("DELETE /api/reviews error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete review" },
      { status: 500 }
    );
  }
}