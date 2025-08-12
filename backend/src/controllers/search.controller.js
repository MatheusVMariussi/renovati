import { searchMapPoints } from '../services/googleMapsSearch.js';
import { getAddressByCEP } from '../services/viaCep.js';

// Busca pontos de coleta
export const searchCollectionPoints = async (req, res) => {
  const { cep } = req.body;

  try {
    const address = await getAddressByCEP(cep);
    const points = await searchMapPoints(address, 'Ponto de coleta de lixo eletrônico');

    return res.status(200).json(points);
  } catch (error) {
    return res.status(500).json({ message: 'Erro ao buscar pontos de coleta', error: error.message });
  }
};