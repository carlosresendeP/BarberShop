interface N8nWebhookPayload {
  message: string;
}

interface N8nWebhookResponse {
  response: string; // Adapte isso para o formato de resposta real do seu n8n
  // outros campos que o n8n possa retornar, como 'status', 'data', etc.
}

/**
 * Envia uma mensagem do usuário para o webhook do n8n e retorna a resposta.
 * @param userMessage A mensagem digitada pelo usuário.
 * @returns Uma Promise que resolve com a resposta do chatbot.
 */
export async function sendMessageToN8n(
  userMessage: string,
): Promise<N8nWebhookResponse> {
  // Use uma variável de ambiente para a URL do webhook do n8n
  // Certifique-se de configurar NEXT_PUBLIC_N8N_WEBHOOK_URL no seu .env.local
  const N8N_WEBHOOK_URL = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL;

  if (!N8N_WEBHOOK_URL) {
    console.error(
      "Variável de ambiente NEXT_PUBLIC_N8N_WEBHOOK_URL não configurada.",
    );
    throw new Error("N8n webhook URL não está configurada.");
  }

  try {
    const payload: N8nWebhookPayload = {
      message: userMessage,
    };

    const response = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Se o seu webhook n8n exigir autenticação (ex: API Key), adicione aqui
        // 'Authorization': `Bearer ${process.env.N8N_API_KEY}`,
      },
      body: JSON.stringify(payload),
      cache: "no-store", // Para garantir que a requisição seja sempre nova
    });

    if (!response.ok) {
      const errorData = await response
        .json()
        .catch(() => ({ message: "Erro desconhecido" }));
      throw new Error(
        `Erro na comunicação com o n8n: ${response.status} - ${errorData.message || response.statusText}`,
      );
    }

    const data = await response.json();

    let extractedResponse = "Desculpe, não consegui ler a resposta.";
    // O AI Agent do n8n geralmente retorna o texto no campo "output"
    if (typeof data === "string") {
      extractedResponse = data;
    } else if (Array.isArray(data) && data.length > 0) {
      extractedResponse =
        data[0].output ||
        data[0].response ||
        data[0].text ||
        JSON.stringify(data[0]);
    } else if (data) {
      extractedResponse =
        data.output || data.response || data.text || JSON.stringify(data);
    }

    return { response: extractedResponse };
  } catch (error) {
    console.error("Falha ao enviar mensagem para n8n:", error);
    throw error; // Re-lança o erro para ser tratado pelo componente
  }
}
