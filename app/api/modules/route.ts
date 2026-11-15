import { NextResponse } from "next/server";
import { INITIAL_MODULES, INITIAL_LESSONS, INITIAL_CHALLENGES } from "@/lib/seed-data";

export async function GET() {
  return NextResponse.json({
    modules: INITIAL_MODULES,
    totalLessons: INITIAL_LESSONS.length,
    totalChallenges: INITIAL_CHALLENGES.length,
  });
}
