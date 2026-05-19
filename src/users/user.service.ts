import bcrypt from 'bcryptjs';
import { db } from '../_helpers/db';
import { UserAttributes, UserCreationAttributes, UserModel } from './user.model';

// ── GET ALL ──────────────────────────────────────────────────────────────────
export async function getAll(): Promise<UserModel[]> {
  return db.User.findAll() as Promise<UserModel[]>;
}

// ── GET BY ID ────────────────────────────────────────────────────────────────
export async function getById(id: number): Promise<UserModel> {
  const user = await db.User.findByPk(id) as UserModel | null;
  if (!user) throw new Error('User not found');
  return user;
}

// ── CREATE ───────────────────────────────────────────────────────────────────
export async function create(params: UserCreationAttributes): Promise<UserModel> {
  // Check for duplicate email
  const existing = await db.User.findOne({
    where: { email: params.email },
  }) as UserModel | null;

  if (existing) {
    throw new Error(`Email "${params.email}" is already registered`);
  }

  // Hash password before storing
  const user = { ...params } as UserCreationAttributes;
  if (params.passwordHash) {
    user.passwordHash = await bcrypt.hash(params.passwordHash, 10);
  }

  const createdUser = await db.User.create(user as UserAttributes) as UserModel;
  return getById(createdUser.id);
}

// ── UPDATE ───────────────────────────────────────────────────────────────────
export async function update(
  id: number,
  params: Partial<UserCreationAttributes>
): Promise<UserModel> {
  const user = await getById(id);

  // If email is changing, ensure it isn't taken by another user
  if (params.email && params.email !== (user as UserAttributes).email) {
    const duplicate = await db.User.findOne({
      where: { email: params.email },
    }) as UserModel | null;
    if (duplicate) throw new Error(`Email "${params.email}" is already taken`);
  }

  // Hash new password if provided
  if (params.passwordHash) {
    params.passwordHash = await bcrypt.hash(params.passwordHash, 10);
  }

  await db.User.update(params, { where: { id } });
  return getById(id);
}

// ── DELETE ───────────────────────────────────────────────────────────────────
export async function remove(id: number): Promise<void> {
  await getById(id); // throws 404 if not found
  await db.User.destroy({ where: { id } });
}
