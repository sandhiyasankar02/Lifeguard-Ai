import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiActivity, FiUsers, FiShield, FiZap } from 'react-icons/fi';
import styled from 'styled-components';
import Chatbot from '../components/chatbot';
import ImageAnalysis from '../components/imageAnalysis';
const Home = () => {
  const [activeTab, setActiveTab] = useState('chatbot');

  const features = [
    {
      icon: <FiActivity />,
      title: 'AI-Powered Diagnosis',
      description: 'Advanced algorithms analyze symptoms with high accuracy'
    },
    {
      icon: <FiUsers />,
      title: 'Doctor Network',
      description: 'Connect with certified healthcare professionals'
    },
    {
      icon: <FiShield />,
      title: 'Secure & Private',
      description: 'End-to-end encryption for all medical data'
    },
    {
      icon: <FiZap />,
      title: 'Instant Access',
      description: '24/7 availability from anywhere'
    }
  ];

  return (
    <HomeContainer>
      <HeroSection>
        <div className="container">
          <HeroContent>
            <HeroTitle>
              Revolutionizing Healthcare with <Highlight>AI-Powered</Highlight> Medical Assistance
            </HeroTitle>
            <HeroDescription>
              Lifeguard AI integrates artificial intelligence with telemedicine to provide accurate symptom analysis, 
              image diagnostics, and seamless doctor consultations from the comfort of your home.
            </HeroDescription>
            <HeroButtons>
              <Link to="/auth">
                <Button primary>Get Started Free</Button>
              </Link>
              <Link to="/telemedicine">
                <Button outline>View Doctors</Button>
              </Link>
            </HeroButtons>
          </HeroContent>
        </div>
      </HeroSection>

      <FeaturesSection>
        <div className="container">
          <div className="section-title">
            <h2>Comprehensive Healthcare Platform</h2>
            <p>Combining cutting-edge technology with medical expertise</p>
          </div>
          
          <FeaturesGrid>
            {features.map((feature, index) => (
              <FeatureCard key={index}>
                <FeatureIcon>{feature.icon}</FeatureIcon>
                <FeatureTitle>{feature.title}</FeatureTitle>
                <FeatureDescription>{feature.description}</FeatureDescription>
              </FeatureCard>
            ))}
          </FeaturesGrid>
        </div>
      </FeaturesSection>

      <ToolsSection>
        <div className="container">
          <div className="section-title">
            <h2>AI Medical Tools</h2>
            <p>Try our intelligent healthcare assistants</p>
          </div>
          
          <Tabs>
            <Tab active={activeTab === 'chatbot'} onClick={() => setActiveTab('chatbot')}>
              <FiActivity /> AI Chatbot
            </Tab>
            <Tab active={activeTab === 'image'} onClick={() => setActiveTab('image')}>
              <FiShield /> Image Analysis
            </Tab>
          </Tabs>
          
          <ToolsContent>
            {activeTab === 'chatbot' ? <Chatbot /> : <ImageAnalysis />}
          </ToolsContent>
        </div>
      </ToolsSection>

      <CTASection>
        <div className="container">
          <CTAContent>
            <h2>Ready to Transform Your Healthcare Experience?</h2>
            <p>Join thousands of users who trust Lifeguard AI for their medical needs</p>
            <Link to="/auth">
              <Button primary large>Start Your Free Trial</Button>
            </Link>
          </CTAContent>
        </div>
      </CTASection>
    </HomeContainer>
  );
};

const HomeContainer = styled.div`
  width: 100%;
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 0;
  text-align: center;
`;

const HeroContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 1rem;
`;

const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 1.5rem;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Highlight = styled.span`
  color: #ffd166;
`;

const HeroDescription = styled.p`
  font-size: 1.25rem;
  opacity: 0.9;
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const HeroButtons = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
`;

const Button = styled.button`
  padding: ${props => props.large ? '1rem 2rem' : '0.75rem 1.5rem'};
  font-size: ${props => props.large ? '1.125rem' : '1rem'};
  border-radius: 8px;
  border: 2px solid ${props => props.primary ? 'transparent' : 'white'};
  background: ${props => props.primary ? 'white' : 'transparent'};
  color: ${props => props.primary ? '#667eea' : 'white'};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
`;

const FeaturesSection = styled.section`
  padding: 4rem 0;
  background: #f8f9fa;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const FeatureCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: var(--border-radius);
  text-align: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }
`;

const FeatureIcon = styled.div`
  font-size: 3rem;
  color: var(--primary);
  margin-bottom: 1rem;
`;

const FeatureTitle = styled.h3`
  margin-bottom: 1rem;
  color: var(--dark);
`;

const FeatureDescription = styled.p`
  color: var(--gray);
  line-height: 1.6;
`;

const ToolsSection = styled.section`
  padding: 4rem 0;
`;

const Tabs = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const Tab = styled.button`
  padding: 1rem 2rem;
  background: ${props => props.active ? 'var(--primary)' : 'transparent'};
  color: ${props => props.active ? 'white' : 'var(--primary)'};
  border: 2px solid var(--primary);
  border-radius: var(--border-radius);
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s;
  
  &:hover {
    background: ${props => props.active ? 'var(--primary-dark)' : 'rgba(26, 115, 232, 0.05)'};
  }
`;

const ToolsContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const CTASection = styled.section`
  padding: 4rem 0;
  background: linear-gradient(135deg, #1a73e8 0%, #0d47a1 100%);
  color: white;
  text-align: center;
`;

const CTAContent = styled.div`
  max-width: 600px;
  margin: 0 auto;
  
  h2 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    
    @media (max-width: 768px) {
      font-size: 2rem;
    }
  }
  
  p {
    font-size: 1.25rem;
    opacity: 0.9;
    margin-bottom: 2rem;
  }
`;

export default Home;