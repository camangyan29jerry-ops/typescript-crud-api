import { Router, Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { validateRequest } from '../_middleware/validateRequest';
import { Role } from '../_helpers/role';
import * as userService from './user.service';

const router = Router();

// ── Routes ───────────────────────────────────────────────────────────────────
router.get('/', getAll);
router.get('/:id', getById);
router.post('/', createSchema, create);
router.put('/:id', updateSchema, update);
router.delete('/:id', _delete);

export { router };

// ── Schemas ──────────────────────────────────────────────────────────────────
function createSchema(req: Request, res: Response, next: NextFunction): void {
  const schema = Joi.object({
    firstName: Joi.string().required(),
    lastName: Joi.string().required(),
    email: Joi.string().email().required(),
    role: Joi.string()
      .valid(...Object.values(Role))
      .required(),
    password: Joi.string().min(6).required(),
  });
  validateRequest(schema)(req, res, next);
}

function updateSchema(req: Request, res: Response, next: NextFunction): void {
  const schema = Joi.object({
    firstName: Joi.string().empty(''),
    lastName: Joi.string().empty(''),
    email: Joi.string().email().empty(''),
    role: Joi.string()
      .valid(...Object.values(Role))
      .empty(''),
    password: Joi.string().min(6).empty(''),
  });
  validateRequest(schema)(req, res, next);
}

// ── Handlers ─────────────────────────────────────────────────────────────────
async function getAll(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const users = await userService.getAll();
    res.json(users);
  } catch (err) {
    next(err);
  }
}

async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const user = await userService.getById(Number(req.params.id));
    res.json(user);
  } catch (err) {
    next(err);
  }
}

async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // Map `password` field to `passwordHash` for the service layer
    const params = { ...req.body, passwordHash: req.body.password };
    delete params.password;
    const user = await userService.create(params);
    res.json(user);
  } catch (err) {
    next(err);
  }
}

async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const params = { ...req.body };
    if (params.password) {
      params.passwordHash = params.password;
      delete params.password;
    }
    const user = await userService.update(Number(req.params.id), params);
    res.json(user);
  } catch (err) {
    next(err);
  }
}

async function _delete(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await userService.remove(Number(req.params.id));
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    next(err);
  }
}
