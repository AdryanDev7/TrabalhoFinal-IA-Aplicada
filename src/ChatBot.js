import React, { useState } from 'react';
import axios from 'axios';
import './ChatBot.css';

// ATENÇÃO: COLOQUE A SUA CHAT URL AQUI!
const CHATBOT_URL = "http://localhost:5678/webhook/b903b4a0-565e-493f-9798-3573dff5ed2e/chat";

const FAQ_QUESTIONS = [
    { question: "Quais jogos estão disponíveis?", icon: "🎮" },
    { question: "Como posso encontrar jogos por gênero?", icon: "🎯" },
    { question: "O que é o GameMaster AI?", icon: "🤖" },
    { question: "Como faço para cadastrar jogos?", icon: "➕" },
    { question: "Quais plataformas são suportadas?", icon: "💻" },
    { question: "Como funciona o sistema de recomendações?", icon: "⭐" }
];

const Chatbot = () => {
    const [messages, setMessages] = useState([
        { sender: 'bot', text: 'E aí, jogador(a)! Pronto(a) para a próxima fase? 👾 Qual a sua missão hoje?' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [showFAQ, setShowFAQ] = useState(true);

    const sendMessage = async (question = null) => {
        const messageToSend = question || input.trim();
        if (!messageToSend || loading) return;

        const userMessage = { sender: 'user', text: messageToSend };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);
        setShowFAQ(false);

        try {
            const response = await axios.post(CHATBOT_URL, {
                chatInput: messageToSend,
                sessionId: "react-app-session"
            });

            const botResponse = response.data;

            // Extrai o texto da resposta de forma inteligente
            let responseText = '';
            if (typeof botResponse === 'string') {
                responseText = botResponse;
            } else if (botResponse && typeof botResponse === 'object') {
                // Tenta extrair de várias propriedades comuns
                responseText = botResponse.output || botResponse.message || botResponse.text || botResponse.response || 
                              (botResponse.data && (botResponse.data.output || botResponse.data.message)) ||
                              JSON.stringify(botResponse);
            } else {
                responseText = String(botResponse);
            }

            setMessages(prev => [...prev, {
                sender: 'bot',
                text: responseText
            }]);

        } catch (error) {
            console.error("Erro ao conectar com o n8n:", error);
            setMessages(prev => [...prev, { 
                sender: 'bot', 
                text: 'Game Over! 💀 Falha na conexão com o GameMaster. Verifique se o servidor n8n está rodando.' 
            }]);
        } finally {
            setLoading(false);
        }
    };

    const handleFAQClick = (question) => {
        sendMessage(question);
    };

    return (
        <div className="chatbot-page-container">
            <div className="chatbot-wrapper">
                <div className="chatbot-container">
                    <div className="chatbot-header">
                        <h3 className="chatbot-title">
                            <span className="title-icon">🤖</span>
                            GameMaster AI
                            <span className="title-icon">🎮</span>
                        </h3>
                        <p className="chatbot-subtitle">Seu assistente virtual para jogos</p>
                    </div>

                    {showFAQ && messages.length === 1 && (
                        <div className="faq-section">
                            <h4 className="faq-title">Perguntas Frequentes</h4>
                            <div className="faq-grid">
                                {FAQ_QUESTIONS.map((faq, index) => (
                                    <button
                                        key={index}
                                        className="faq-item"
                                        onClick={() => handleFAQClick(faq.question)}
                                    >
                                        <span className="faq-icon">{faq.icon}</span>
                                        <span className="faq-question">{faq.question}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="chatbot-messages">
                        {messages.map((msg, index) => (
                            <div key={index} className={`message ${msg.sender}`}>
                                <div className="message-bubble">
                                    {msg.sender === 'bot' && <span className="bot-avatar">🤖</span>}
                                    <pre className="message-text">{msg.text}</pre>
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="loading-indicator">
                                <span className="loading-dots">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </span>
                                <p className="loading-text">GameMaster pensando...</p>
                            </div>
                        )}
                    </div>

                    <div className="chatbot-input-form">
                        <input
                            type="text"
                            className="chatbot-input"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                            placeholder={loading ? "Carregando..." : "Qual é a sua missão, player?"}
                            disabled={loading}
                        />
                        <button onClick={() => sendMessage()} disabled={loading || !input.trim()} className="chatbot-button">
                            <span className="button-icon">➤</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Chatbot;