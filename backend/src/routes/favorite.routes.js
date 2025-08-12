import { Router } from 'express';
import { createFavorite, getAllFavorites, deleteFavorite } from '../controllers/favorite.controller.js';
import { authenticate } from '../middlewares/authenticate.middleware.js';

const favoriteRoutes = Router();

favoriteRoutes.post('/', authenticate, createFavorite);
favoriteRoutes.get('/', authenticate, getAllFavorites);
favoriteRoutes.delete('/:id', authenticate, deleteFavorite);

export default favoriteRoutes;