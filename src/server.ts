import express, { Application } from 'express';
import cors from 'cors';
import { initialize } from './_helpers/db';
import { router as usersRouter } from './users/users.controller';
import { errorHandler } from './_middleware/errorHandler';

const app: Application = express();

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/users', usersRouter);

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/', (_req, res) => {
  res.json({ message: '✅ TypeScript CRUD API is running!' });
});

// ── Global error handler (must be last) ──────────────────────────────────────
app.use(errorHandler);

// ── Start server after DB is ready (except in test mode) ───────────────
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 4000;

if (process.env.NODE_ENV !== 'test') {
  initialize()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`✅ Server running on http://localhost:${PORT}`);
      });
    })
    .catch((err: Error) => {
      console.error('❌ Failed to initialize database:', err.message);
      process.exit(1);
    });
}

export { app };
