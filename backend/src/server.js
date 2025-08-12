import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import favoriteRoutes from "./routes/favorite.routes.js";
import searchRoutes from "./routes/search.routes.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

// Rotas
app.use('/auth', authRoutes);
app.use('/favorites', favoriteRoutes);
app.use('/search', searchRoutes);

// Starta o servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running...`);
});