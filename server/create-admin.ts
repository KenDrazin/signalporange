import bcrypt from "bcryptjs";
import { db } from "./db";
import { adminUsers } from "@shared/schema";

async function createAdmin() {
  const username = process.argv[2] || "admin";
  const password = process.argv[3] || "admin123";

  try {
    // Hash the password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create admin user
    const result = await db.insert(adminUsers).values({
      username,
      passwordHash,
      twoFactorEnabled: false,
    }).returning();

    console.log("Admin user created successfully:");
    console.log(`Username: ${username}`);
    console.log(`Password: ${password}`);
    console.log(`ID: ${result[0].id}`);
    console.log("\nPlease change the password after first login!");
  } catch (error) {
    console.error("Error creating admin user:", error);
    process.exit(1);
  }

  process.exit(0);
}

createAdmin();
