import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  const body = await request.json();
  console.log(body);

  const client = await clientPromise;
  const db = client.db("bitLinks");
  const collection = db.collection("url");

  // check if short url already exists
  const doc = await collection.findOne({ shortUrl: body.shorturl });

  if (doc) {
    return Response.json({
      message: "Short URL already exists!",
      success: false,
      error: true,
    });
  }

  // insert new url
  await collection.insertOne({
    url: body.url,
    shortUrl: body.shorturl,
  });

  return Response.json({
    message: "URL generated successfully",
    success: true,
    error: false,
  });
}
