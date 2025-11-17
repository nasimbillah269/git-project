import { connect } from "../../lib/db";


export async function GET() {

  try {
    const db = await connect();
    const [rows] = await db.query("SELECT * FROM users");
    await db.end();

    return new Response(JSON.stringify(rows), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error(error); // logs the actual error
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}


export async function POST(req) {
  try {
    const { user_name, user_email, user_mobile } = await req.json();
    const db = await connect();

       // Generate UUID
    const user_id = crypto.randomUUID();


    // Insert user with dynamic UUID
    await db.query(
      "INSERT INTO users (user_id, user_name, user_email, user_mobile) VALUES (?, ?, ?, ?)", 
      [user_id, user_name.trim(), user_email.trim(), user_mobile.trim()]
    );

    return new Response(JSON.stringify({ message: "User added" }), { status: 200 });
  } catch (error) {
    console.error("Error inserting user:", error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}
