import type { User } from '../types';

export function hasRole(user: User | null, role: string) {
  return !!user?.roles?.includes(role);
}
