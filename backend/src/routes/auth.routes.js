import { Router } from 'express';
import { me, signIn, signUp } from '../controllers/auth.controller.js';
import { authenticate } from '../middlewares/authenticate.middleware.js';

const authRoutes = Router();

authRoutes.post('/signup', signUp);
authRoutes.post('/signin', signIn);
authRoutes.get('/me', authenticate, me);

export default authRoutes;