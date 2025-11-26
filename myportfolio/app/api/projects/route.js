import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("Portfolio");

    const projects = await db.collection("projects").find({}).toArray();

    return Response.json(projects);
  } catch (err) {
    console.error("PROJECTS API ERROR:", err);
    return new Response(JSON.stringify({ error: "API failed" }), {
      status: 500,
    });
  }
}
