import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectDB } from "./config/db.js";
import User from "./models/User.js";
import File from "./models/File.js";

await connectDB();
const email = "demo@example.com";
const password = "Demo1234!";
let user = await User.findOne({ email });
if (!user)
  user = await User.create({
    name: "Demo User",
    email,
    password: await bcrypt.hash(password, 12),
  });
console.log("Seed complete");
console.log(`Demo login: ${email} / ${password}`);
await File.deleteMany({ owner: user.id });
console.log(
  "Demo account is ready. Upload a file after signing in to try sharing.",
);
process.exit(0);
