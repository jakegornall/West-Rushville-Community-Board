import { initializeDatabase } from "@/lib/db";
import { NextResponse } from "next/server";

let initialized = false;

export async function GET() {
  if (initialized) {
    return NextResponse.json({ status: "already initialized" });
  }

  try {
    await initializeDatabase();
    initialized = true;
    return NextResponse.json({ status: "initialized" });
  } catch (error) {
    console.error("Database initialization failed:", error);
    return NextResponse.json(
      { status: "error", message: "Failed to initialize database" },
      { status: 500 }
    );
  }
}
