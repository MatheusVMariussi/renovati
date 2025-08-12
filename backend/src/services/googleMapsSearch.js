import axios from "axios";

const API_KEY = process.env.GOOGLE_API_KEY;

export async function searchMapPoints(address, search) {
  try {
    const query = `${search}, ${address}`;
    const urlPlaces = "https://maps.googleapis.com/maps/api/place/textsearch/json";

    const params = {
      query: query,
      key: API_KEY,
    };

    const response = await axios.get(urlPlaces, { params });
    const data = response.data;
    const status = data.status;
    
    if (status !== "OK") {
      const erroMsg = data.error_message || "";
      throw new Error(`${status}${erroMsg ? " - " + erroMsg : ""}`);
    }

    const resultados = data.results || [];
    if (resultados.length === 0) {
      throw new Error("Nenhum ponto de coleta encontrado para a busca especificada.");
    }

    resultados.slice(0, 5).forEach((lugar, i) => {
      const nome       = lugar.name || "Nome não disponível";
      const enderecoF  = lugar.formatted_address || "Endereço não disponível";
      const coords     = lugar.geometry?.location || {};
      const lat        = coords.lat ?? "n/a";
      const lng        = coords.lng ?? "n/a";
      console.log(`${i + 1}. ${nome} — ${enderecoF} (${lat}, ${lng})`);
    });

    // Apenas os 5 primeiros resultados são retornados
    return resultados.slice(0, 5); // <<--- ADICIONE ESTA LINHA PARA RETORNAR OS DADOS
    
  } catch (err) {
    throw new Error(`Erro ao buscar pontos de coleta: ${err.message}`);
  }
}