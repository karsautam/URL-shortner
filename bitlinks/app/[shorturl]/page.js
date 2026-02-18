import { redirect } from "next/navigation";
import clientPromise from "@/lib/mongodb";

export default async function Page({ params }) {

  const { shorturl } = params;

  console.log("Param:", shorturl);

  const client = await clientPromise;
  const db = client.db("bitLinks");
  const collection = db.collection("url");

  const doc = await collection.findOne({ shorturl });


  console.log("Doc:", doc);

  if (doc) {
    redirect(doc.url);
  }

  redirect("/");
}
