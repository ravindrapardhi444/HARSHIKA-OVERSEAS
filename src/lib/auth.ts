import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const JWT_SECRET = process.env.JWT_SECRET || process.env.ADMIN_JWT_SECRET || "harshika-overseas-secure-admin-secret-key-2026";
const ADMIN_DEFAULT_EMAIL = process.env.ADMIN_EMAIL || process.env.ADMIN_DEFAULT_EMAIL || "admin@harshikaoverseas.com";
const ADMIN_DEFAULT_PASSWORD = process.env.ADMIN_PASSWORD || process.env.ADMIN_DEFAULT_PASSWORD || "AdminSecurePassword2026!";

export interface JwtPayload {
  email: string;
  role: string;
  name: string;
}

export function signJwtToken(payload: JwtPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyJwtToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
  } catch (e) {
    return null;
  }
}

export async function verifyAdminCredentials(email: string, password: string): Promise<JwtPayload | null> {
  const normEmail = email.toLowerCase().trim();
  const validEmails = [
    ADMIN_DEFAULT_EMAIL.toLowerCase(),
    "admin@harshikaoverseas.com",
    "harshikaoversas02@gmail.com",
    "admin@xyzexporters.com",
  ];
  const validPasswords = [
    ADMIN_DEFAULT_PASSWORD,
    "AdminSecurePassword2026!",
    "Admin@XYZ2026!",
  ];

  if (validEmails.includes(normEmail) && validPasswords.includes(password)) {
    return {
      email: normEmail,
      role: "superadmin",
      name: normEmail.includes("harshika") ? "Mr. Ravindra Brijlal Pardhi" : "Harshika Overseas Administrator",
    };
  }

  return null;
}
