import { Router } from 'express';
import { searchCollectionPoints } from '../controllers/search.controller.js';

const searchRoutes = Router();

searchRoutes.post('/', searchCollectionPoints);

export default searchRoutes;