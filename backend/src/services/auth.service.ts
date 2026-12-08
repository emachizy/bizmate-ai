import bcrypt from "bcryptjs";
import { db } from "../database/db";
import { generateToken } from "../utils/jwt";

// Register service
export const registerUser = async (
  name: string,
  email: string,
  password: string,
  //   role: string,
) => {
  const existing = db.prepare("SELECT * FROM users WHERE email=?").get(email);

  if (existing) {
    throw new Error("Email already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const result = db
    .prepare(
      `
      INSERT INTO users
      (name,email,password,role)
      VALUES (?,?,?,?)
    `,
    )
    .run(name, email, hashedPassword, role);

  return result.lastInsertRowid;
};

// Login service
export const loginUser = async (email: string, password: string) => {
  const user = db
    .prepare("SELECT * FROM users WHERE email=?")
    .get(email) as any;

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) {
    throw new Error("Invalid credentials");
  }

  const token = generateToken(user.id, user.role);

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      role: user.role,
    },
  };
};
