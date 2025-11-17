// lib/db.js
import mysql from "mysql2/promise";

export async function connect() {
    try {
    const connection = await mysql.createConnection({
      host: "localhost",
      user: "root",       // XAMPP default
      password: "",       // XAMPP default
      database: "nextjs_db"
    });
    console.log("✅ Database connected successfully!");
    return connection;
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    throw error;
  }
}
