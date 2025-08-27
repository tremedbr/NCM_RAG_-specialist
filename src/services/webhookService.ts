import axios from 'axios';
import { WebhookResponse, NCMResult } from '../types';

const WEBHOOK_URL = 'https://webhook.n8n.tremed.com.br/webhook/NCM_Specialist';

export const searchNCM = async (productName: string): Promise<WebhookResponse> => {
  try {
    if (!productName.trim()) {
      return {
        success: false,
        error: 'Nome do produto é obrigatório'
      };
    }

    console.log('Enviando requisição POST para:', WEBHOOK_URL);
    console.log('Produto:', productName.trim());

    const payload = {
      product: productName.trim()
    };
    
    console.log('Payload:', JSON.stringify(payload));

    const response = await axios.post(WEBHOOK_URL, payload, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      timeout: 30000, // 30 segundos timeout
      withCredentials: false // Evita problemas de CORS
    });

    console.log('Resposta recebida:', response.data);

    // Processando array de resultados do webhook
    let results: NCMResult[] = [];
    
    if (Array.isArray(response.data)) {
      results = response.data.map((item: any) => ({
        ncm_code: item.ncm_code || item.ncm || '',
        description: item.description || '',
        score: parseFloat(item.score) || 0
      }));
    } else if (response.data && typeof response.data === 'object') {
      // Caso retorne um único objeto
      results = [{
        ncm_code: response.data.ncm_code || response.data.ncm || '',
        description: response.data.description || '',
        score: parseFloat(response.data.score) || 0
      }];
    }

    return {
      success: true,
      data: results
    };

  } catch (error: any) {
    console.error('Erro ao consultar NCM:', error);
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      response: error.response?.data,
      status: error.response?.status
    });
    
    let errorMessage = 'Erro interno do servidor';
    
    if (error.code === 'ECONNREFUSED') {
      errorMessage = 'Não foi possível conectar ao servidor. Verifique se o webhook está ativo.';
    } else if (error.code === 'ENOTFOUND') {
      errorMessage = 'Servidor não encontrado. Verifique a URL do webhook.';
    } else if (error.code === 'ECONNABORTED') {
      errorMessage = 'Tempo limite excedido. O servidor demorou para responder.';
    } else if (error.response) {
      errorMessage = `Erro ${error.response.status}: ${error.response.data?.message || error.response.statusText || 'Erro na resposta do servidor'}`;
    } else if (error.request) {
      errorMessage = 'Erro de conexão. Verifique sua internet e se o webhook está funcionando.';
    } else {
      errorMessage = error.message || 'Erro desconhecido';
    }

    return {
      success: false,
      error: errorMessage
    };
  }
};
