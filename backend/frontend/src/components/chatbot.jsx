
import React, { useState, useRef, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../App';
import { FiSend, FiUser, FiCpu, FiLoader } from 'react-icons/fi';
import { toast } from 'react-toastify';
import styled from 'styled-components';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm Lifeguard AI, your medical assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const currentInput = input;

    const userMessage = {
      id: Date.now(),
      text: currentInput,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');

      const conversationHistory = messages.slice(-5).map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'assistant',
        content: msg.text
      }));

      const response = await axios.post(
        '/api/chat/medical-chat',
        {
          message: currentInput,
          conversationHistory
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const botMessage = {
        id: Date.now() + 1,
        text: response.data.response || 'I could not generate a response. Please try again.',
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);

    } catch (error) {
      console.error('Chat error:', error);
      toast.error('Failed to get response. Please try again.');

      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 2,
          text: "I'm having trouble connecting right now. Please try again in a moment.",
          sender: 'bot',
          timestamp: new Date()
        }
      ]);

    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const exampleQuestions = [
    'What are common flu symptoms?',
    'How to treat a mild burn?',
    'When should I see a doctor for headache?',
    'What are symptoms of COVID-19?'
  ];

  return (
    <ChatContainer>
      <ChatHeader>
        <FiCpu size={20} />
        <h3>LifeGuard AI Assistant</h3>
        <StatusIndicator active={!loading} />
      </ChatHeader>

      <MessagesContainer>
        {messages.map(message => (
          <Message key={message.id} isBot={message.sender === 'bot'}>
            <Avatar isBot={message.sender === 'bot'}>
              {message.sender === 'bot' ? <FiCpu /> : <FiUser />}
            </Avatar>

            <MessageContent>
              <MessageText isBot={message.sender === 'bot'}>
                {message.text}
              </MessageText>

              <MessageTime>
                {new Date(message.timestamp).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </MessageTime>
            </MessageContent>
          </Message>
        ))}

        {loading && (
          <Message isBot={true}>
            <Avatar isBot={true}>
              <FiCpu />
            </Avatar>

            <MessageContent>
              <TypingIndicator>
                <span></span>
                <span></span>
                <span></span>
              </TypingIndicator>
            </MessageContent>
          </Message>
        )}

        <div ref={messagesEndRef} />
      </MessagesContainer>

      <ExampleSection>
        <p>Try asking:</p>

        <ExampleGrid>
          {exampleQuestions.map((question, index) => (
            <ExampleButton
              key={index}
              onClick={() => setInput(question)}
              disabled={loading}
            >
              {question}
            </ExampleButton>
          ))}
        </ExampleGrid>
      </ExampleSection>

      <InputSection>
        <Input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Type your health question here..."
          disabled={loading}
          rows={2}
        />

        <SendButton
          onClick={sendMessage}
          disabled={loading || !input.trim()}
        >
          {loading ? <FiLoader className="spin" /> : <FiSend />}
        </SendButton>
      </InputSection>

      <Disclaimer>
        <strong>Disclaimer:</strong> This AI assistant provides general
        medical information only. Always consult a healthcare professional
        for medical concerns.
      </Disclaimer>
    </ChatContainer>
  );
};

const ChatContainer = styled.div`
  background: white;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  max-height: 600px;
`;

const ChatHeader = styled.div`
  background: var(--primary);
  color: white;
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;

  h3 {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 600;
  }
`;

const StatusIndicator = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${props => props.active ? '#34a853' : '#ea4335'};
  margin-left: auto;
`;

const MessagesContainer = styled.div`
  flex: 1;
  padding: 1.5rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Message = styled.div`
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  justify-content: ${props => props.isBot ? 'flex-start' : 'flex-end'};
  flex-direction: ${props => props.isBot ? 'row' : 'row-reverse'};
`;

const Avatar = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: ${props => props.isBot ? '#e8f0fe' : '#f1f3f4'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.isBot ? 'var(--primary)' : 'var(--gray)'};
  flex-shrink: 0;
`;

const MessageContent = styled.div`
  max-width: 70%;
`;

const MessageText = styled.div`
  background: ${props => props.isBot ? '#f8f9fa' : 'var(--primary)'};
  color: ${props => props.isBot ? 'var(--dark)' : 'white'};
  padding: 0.75rem 1rem;
  border-radius: 18px;
  border-bottom-left-radius: ${props => props.isBot ? '4px' : '18px'};
  border-bottom-right-radius: ${props => props.isBot ? '18px' : '4px'};
  line-height: 1.5;
  word-wrap: break-word;
`;

const MessageTime = styled.div`
  font-size: 0.75rem;
  color: var(--gray);
  margin-top: 0.25rem;
`;

const TypingIndicator = styled.div`
  display: flex;
  gap: 0.25rem;

  span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--gray);
    animation: bounce 1.4s infinite ease-in-out;

    &:nth-child(1) { animation-delay: -0.32s; }
    &:nth-child(2) { animation-delay: -0.16s; }
  }

  @keyframes bounce {
    0%, 80%, 100% { transform: scale(0); }
    40% { transform: scale(1); }
  }
`;

const ExampleSection = styled.div`
  padding: 0 1.5rem;
  margin-bottom: 1rem;

  p {
    font-size: 0.875rem;
    color: var(--gray);
    margin-bottom: 0.5rem;
  }
`;

const ExampleGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const ExampleButton = styled.button`
  background: #f8f9fa;
  border: 1px solid var(--light-gray);
  border-radius: 20px;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  color: var(--primary);
  cursor: pointer;
  transition: all 0.2s;

  &:hover:not(:disabled) {
    background: #e8f0fe;
    border-color: var(--primary);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const InputSection = styled.div`
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--light-gray);
  display: flex;
  gap: 0.75rem;
  align-items: center;
`;

const Input = styled.textarea`
  flex: 1;
  border: 1px solid var(--light-gray);
  border-radius: 24px;
  padding: 0.75rem 1.25rem;
  font-size: 1rem;
  resize: none;
  min-height: 48px;
  max-height: 120px;

  &:focus {
    outline: none;
    border-color: var(--primary);
  }

  &:disabled {
    background: #f8f9fa;
    cursor: not-allowed;
  }
`;

const SendButton = styled.button`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--primary);
  color: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: var(--primary-dark);
  }

  &:disabled {
    background: var(--light-gray);
    cursor: not-allowed;
  }

  .spin {
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const Disclaimer = styled.div`
  padding: 0.75rem 1.5rem;
  background: #fff3cd;
  border-top: 1px solid #ffeaa7;
  font-size: 0.75rem;
  color: #856404;
`;

export default Chatbot;
