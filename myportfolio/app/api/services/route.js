import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("Portfolio");

    const services = await db.collection("services").find({}).toArray();

    return Response.json(services);
  } catch (err) {
    console.error("SERVICES API ERROR:", err);
    return new Response(JSON.stringify({ error: "API failed" }), {
      status: 500,
    });
  }
}
