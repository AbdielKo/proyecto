import bcrypt from 'bcryptjs';

export function hash(plain: string): string {
  return bcrypt.hashSync(plain, 10);
}

export function compare(plain: string, hashed: string): boolean {
  return bcrypt.compareSync(plain, hashed);
}
