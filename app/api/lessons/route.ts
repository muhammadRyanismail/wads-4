import { NextResponse } from "next/server";

const lessons = [
  { id: 1, title: "Basic Greetings", level: "Beginner" },
  { id: 2, title: "Food Vocabulary", level: "Beginner" }
];

// GET /api/lessons
export async function GET() {
  return NextResponse.json(lessons);
}

// POST /api/lessons
export async function POST(request: Request) {
  const body = await request.json();

  const newLesson = {
    id: Date.now(),
    title: body.title,
    level: body.level,
  };

  return NextResponse.json(newLesson, { status: 201 });
}
// PUT /api/lessons
export async function PUT(request: Request) {
  const body = await request.json();

  const updatedLesson = {
    id: body.id,
    title: body.title,
    level: body.level,
  };

  return NextResponse.json(updatedLesson);
}
// DELETE /api/lessons
export async function DELETE(request: Request) {
  const body = await request.json();

  return NextResponse.json({
    message: `Lesson with id ${body.id} deleted`
  });
}