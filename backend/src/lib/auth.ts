import bcrypt from "bcryptjs";
import jwt, { type JwtPayload } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("A variável de ambiente JWT_SECRET não foi definida.");
}

const SECRET: string = JWT_SECRET;

export function signToken(userId: string): string {
  return jwt.sign({ sub: userId }, SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string): string | null {
  try {
    const payload = jwt.verify(token, SECRET, { algorithms: ["HS256"] }) as JwtPayload;
    return typeof payload.sub === "string" ? payload.sub : null;
  } catch {
    return null;
  }
}

// Usado no login quando o e-mail não existe, para igualar o tempo de resposta
export const DUMMY_PASSWORD_HASH = bcrypt.hashSync("financy#dummy!password", 10);

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}
