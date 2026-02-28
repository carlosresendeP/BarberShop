// components/chatbot/Chatbot.tsx
"use client";

import  { useState, useRef, useEffect, FormEvent } from "react";
import { sendMessageToN8n } from "@/services/chatbot.service";

// Importa os componentes do Shadcn UI
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar"; // Para ícones de usuário/bot
import { MessageCircleMore, X } from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: string;
}

export function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showChat, setShowChat] = useState<boolean>(false);
  const [showTextMessage, setShowTextMessage] = useState<boolean>(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const newUserMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: "user",
      timestamp: new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const botResponse = await sendMessageToN8n(inputMessage);
      const newBotMessage: Message = {
        id: Date.now().toString() + "-bot",
        text:
          botResponse.response ||
          "Desculpe, não consegui obter uma resposta no momento.",
        sender: "bot",
        timestamp: new Date().toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, newBotMessage]);
    } catch (error) {
      console.error("Erro ao enviar mensagem para n8n:", error);
      const errorMessage: Message = {
        id: Date.now().toString() + "-error",
        text: "Ocorreu um erro ao processar sua solicitação. Tente novamente mais tarde.",
        sender: "bot",
        timestamp: new Date().toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const CloseChat = () => {
    setShowChat(false);
    setShowTextMessage(false);
  };

  return (
    <div>
      {!showChat && (
        <Button
          className={`fixed bottom-4 right-4 h-16 rounded-full flex items-center justify-center cursor-pointer z-50
            overflow-hidden shadow-lg bg-chat hover:bg-chat/90 active:bg-chat/80
            ${showTextMessage ? "w-[280px] px-6 gap-2" : "w-16"} 
            transition-all duration-300`}
          onMouseEnter={() => setShowTextMessage(true)}
          onMouseLeave={() => setShowTextMessage(false)}
          onClick={() => setShowChat(true)}
        >
          <MessageCircleMore className="size-7 shrink-0 text-gray-900" />
          {showTextMessage && (
            <p className="whitespace-nowrap font-medium text-gray-900">
              Fale com o assistente virtual
            </p>
          )}
        </Button>
      )}


      {/* Chat */}
      {showChat && (
        <Card className="fixed bottom-4 right-4 flex flex-col h-[500px] p-0 rounded-lg max-w-sm mx-auto shadow-xl z-30 border-none">
          <CardHeader className="flex flex-row items-center justify-between rounded-t-lg space-y-0 p-4 bg-chat text-primary-foreground shadow-sm">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary-foreground text-primary text-lg font-bold">
                  B
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg font-semibold">
                  BarberBot
                </CardTitle>
                <CardDescription className="text-sm font-semibold">
                  Online
                </CardDescription>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-light">💈</span>
              <button
                onClick={CloseChat}
                className="hover:bg-primary-foreground/20 p-1 rounded-full transition-colors flex items-center justify-center"
                aria-label="Fechar chat"
              >
                <X className="size-5" />
              </button>
            </div>
          </CardHeader>

          <CardContent className="flex-1 p-4 overflow-hidden">
            <ScrollArea className="h-full pr-2">
              {" "}
              {/* Adiciona padding interno com pr-2 */}
              <div className="space-y-3">
                {messages.length === 0 && (
                  <div className="text-center text-muted-foreground mt-10">
                    Comece uma conversa! Pergunte sobre agendamentos ou
                    serviços.
                  </div>
                )}
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`flex items-start gap-2 ${msg.sender === "user" ? "flex-row-reverse" : ""}`}
                    >
                      <Avatar className="h-8 w-8">
                        <AvatarFallback
                          className={
                            msg.sender === "user"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-gray-100 text-gray-700"
                          }
                        >
                          {msg.sender === "user" ? "VC" : "BB"}{" "}
                          {/* Iniciais para usuário e bot */}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={`max-w-[75%] px-4 py-2 rounded-lg shadow-sm ${
                          msg.sender === "user"
                            ? "bg-blue-600 text-white rounded-br-none"
                            : "bg-muted-foreground/10 text-foreground rounded-bl-none"
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                        <span
                          className={`block text-xs mt-1 ${msg.sender === "user" ? "text-blue-200" : "text-muted-foreground"}`}
                        >
                          {msg.timestamp}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start items-start gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-gray-100 text-gray-700">
                        BB
                      </AvatarFallback>
                    </Avatar>
                    <div className="max-w-[75%] px-4 py-2 rounded-lg shadow-sm bg-muted-foreground/10 text-foreground rounded-bl-none">
                      <span className="text-sm animate-pulse">
                        Digitando...
                      </span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
          </CardContent>

          <CardFooter className="border-t p-4 bg-muted/50 flex">
            <form onSubmit={handleSendMessage} className="flex flex-1 gap-2">
              <Input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Digite sua mensagem..."
                className="flex-1 outline-none focus:border-green-400"
                aria-label="Mensagem do chat"
                disabled={isLoading}
              />
              <Button
                type="submit"
                disabled={isLoading}
                aria-label="Enviar mensagem"
                className="bg-chat hover:bg-gray-900/90 active:scale-95 font-bold text-white"
              >
                Enviar
              </Button>
            </form>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
