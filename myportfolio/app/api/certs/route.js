import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("Portfolio");

    const certs = await db.collection("certs").find({}).toArray();

    return Response.json(certs);
  } catch (err) {
    console.error("CERTS API ERROR:", err);
    return new Response(JSON.stringify({ error: "API failed" }), {
      status: 500,
    });
  }
}
