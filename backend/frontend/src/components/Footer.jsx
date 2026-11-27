import React from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiLinkedin, FiInstagram, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import styled from 'styled-components';

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <FooterTitle>Lifeguard AI</FooterTitle>
          <FooterText>
            Revolutionizing healthcare with AI-powered diagnostics and telemedicine solutions.
          </FooterText>
          <SocialLinks>
            <SocialLink href="#"><FiFacebook /></SocialLink>
            <SocialLink href="#"><FiTwitter /></SocialLink>
            <SocialLink href="#"><FiLinkedin /></SocialLink>
            <SocialLink href="#"><FiInstagram /></SocialLink>
          </SocialLinks>
        </FooterSection>

        <FooterSection>
          <FooterTitle>Services</FooterTitle>
          <FooterLinks>
            <FooterLink to="/">AI Chatbot</FooterLink>
            <FooterLink to="/telemedicine">Telemedicine</FooterLink>
            <FooterLink to="/">Image Analysis</FooterLink>
            <FooterLink to="/dashboard">Dashboard</FooterLink>
          </FooterLinks>
        </FooterSection>

        <FooterSection>
          <FooterTitle>Company</FooterTitle>
          <FooterLinks>
            <FooterLink to="#">About</FooterLink>
            <FooterLink to="#">Careers</FooterLink>
            <FooterLink to="#">Privacy</FooterLink>
            <FooterLink to="#">Terms</FooterLink>
          </FooterLinks>
        </FooterSection>

        <FooterSection>
          <FooterTitle>Contact</FooterTitle>
          <ContactInfo>
            <ContactItem>
              <FiMapPin />
              <span>123 Health Street</span>
            </ContactItem>
            <ContactItem>
              <FiPhone />
              <span>+1 (800) 123-4567</span>
            </ContactItem>
            <ContactItem>
              <FiMail />
              <span>support@lifeguardai.com</span>
            </ContactItem>
          </ContactInfo>
        </FooterSection>
      </FooterContent>

      <Copyright>
        © 2023 Lifeguard AI. All rights reserved.
      </Copyright>
    </FooterContainer>
  );
};

const FooterContainer = styled.footer`
  background: var(--dark);
  color: white;
  padding: 3rem 0 1rem;
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const FooterTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 1rem;
  color: white;
`;

const FooterText = styled.p`
  color: #bdc1c6;
  line-height: 1.6;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialLink = styled.a`
  color: #bdc1c6;
  font-size: 1.2rem;
  transition: color 0.3s;

  &:hover {
    color: white;
  }
`;

const FooterLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const FooterLink = styled(Link)`
  color: #bdc1c6;
  text-decoration: none;
  transition: color 0.3s;

  &:hover {
    color: white;
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #bdc1c6;

  svg {
    flex-shrink: 0;
  }
`;

const Copyright = styled.div`
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid #3c4043;
  color: #9aa0a6;
  font-size: 0.875rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem 0;
`;

export default Footer;