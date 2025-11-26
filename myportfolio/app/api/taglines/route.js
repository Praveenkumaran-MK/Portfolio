import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("Portfolio");

    const taglines = await db.collection("taglines").find({}).toArray();

    return Response.json(taglines);
  } catch (err) {
    console.error("TAGLINES API ERROR →", err);
    return new Response(JSON.stringify({ error: "API failed" }), {
      status: 500,
    });
  }
}
