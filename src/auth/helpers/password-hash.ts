import * as argon2 from 'argon2';

export async function hashPassword(password: string): Promise<string> {
  try {
    const hash = await argon2.hash(password);
    return hash;
  } catch (err) {
    console.error('Error hashing password:', err);
    throw err;
  }
}

export async function verifyPassword(
  password: string,
  storedHash: string,
): Promise<boolean> {
  try {
    const match = await argon2.verify(storedHash, password);
    return match;
  } catch (err) {
    console.error('Error verifying password:', err);
    throw err;
  }
}
