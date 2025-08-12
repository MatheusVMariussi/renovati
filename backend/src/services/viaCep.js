import axios from "axios";

export async function getAddressByCEP(cep) {
  try {
    cep = cep.replace(/\D/g, "");
    if (cep.length !== 8) {
      throw new Error(`[viaCEP]: CEP inválido: ${cep}`);
    }
    
    const urlViacep = `https://viacep.com.br/ws/${cep}/json/`;
    const response = await axios.get(urlViacep);
    const data = response.data;

    if (data.erro) {
      throw new Error(`[viaCEP]: CEP inválido ou não encontrado: ${cep}`);
    }

    const logradouro = (data.logradouro || "").trim();
    const bairro     = (data.bairro     || "").trim();
    const localidade = (data.localidade || "").trim();
    const uf         = (data.uf         || "").trim();

    let enderecoCompleto = [logradouro, bairro, localidade]
      .filter((parte) => parte.length > 0)
      .join(", ");
    if (uf) {
      enderecoCompleto += ` - ${uf}`;
    }

    return enderecoCompleto;
  } catch (err) {
    throw new Error(`[viaCEP]: Erro ao consultar ViaCEP: ${err.message}`);
  }
}