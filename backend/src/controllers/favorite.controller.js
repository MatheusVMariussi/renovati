import database from '../database/client.js';

// Criar favorito
export const createFavorite = async (req, res) => {
  const { name, address } = req.body;
  const userId = req.user.userId;
  try {
    const favorite = await database.favorite.create({
      data: { userId, name, address },
    });
    return res.status(201).json(favorite);
  } catch (error) {
    return res.status(500).json({ message: 'Erro ao criar favorito', error: error.message });
  }
};

// Buscar todos os favoritos do usuário autenticado
export const getAllFavorites = async (req, res) => {
  const userId = req.user.userId;
  try {
    const favorites = await database.favorite.findMany({
      where: { userId },
    });
    return res.status(200).json(favorites);
  } catch (error) {
    return res.status(500).json({ message: 'Erro ao buscar favoritos', error: error.message });
  }
};

// Deletar favorito por ID (apenas do usuário autenticado)
export const deleteFavorite = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.userId;
  try {
    const favorite = await database.favorite.findUnique({ where: { id: Number(id) } });
    if (!favorite || favorite.userId !== userId) {
      return res.status(403).json({ message: 'Acesso negado' });
    }
    await database.favorite.delete({ where: { id: Number(id) } });
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ message: 'Erro ao deletar favorito', error: error.message });
  }
};