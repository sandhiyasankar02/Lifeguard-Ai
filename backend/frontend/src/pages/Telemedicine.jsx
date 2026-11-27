import React from 'react';
import styled from 'styled-components';
import DoctorList from '../components/Doctorlist';
const Telemedicine = () => {
  return (
    <TelemedicineContainer>
      <div className="container">
        <Header>
          <h1>Telemedicine Services</h1>
          <p>Connect with certified healthcare professionals from the comfort of your home</p>
        </Header>

        <ServicesSection>
          <ServiceCard>
            <ServiceIcon>🎥</ServiceIcon>
            <ServiceTitle>Video Consultations</ServiceTitle>
            <ServiceDescription>
              Face-to-face virtual appointments with doctors via secure video calls
            </ServiceDescription>
          </ServiceCard>

          <ServiceCard>
            <ServiceIcon>💊</ServiceIcon>
            <ServiceTitle>E-Prescriptions</ServiceTitle>
            <ServiceDescription>
              Digital prescriptions sent directly to your preferred pharmacy
            </ServiceDescription>
          </ServiceCard>

          <ServiceCard>
            <ServiceIcon>📅</ServiceIcon>
            <ServiceTitle>Easy Scheduling</ServiceTitle>
            <ServiceDescription>
              Book appointments 24/7 with instant confirmation
            </ServiceDescription>
          </ServiceCard>

          <ServiceCard>
            <ServiceIcon>📱</ServiceIcon>
            <ServiceTitle>Mobile Access</ServiceTitle>
            <ServiceDescription>
              Access healthcare services from any device, anywhere
            </ServiceDescription>
          </ServiceCard>
        </ServicesSection>

        <DoctorsSection>
          <DoctorList />
        </DoctorsSection>

        <HowItWorks>
          <h2>How It Works</h2>
          <Steps>
            <Step>
              <StepNumber>1</StepNumber>
              <StepTitle>Sign Up</StepTitle>
              <StepDescription>Create your account in minutes</StepDescription>
            </Step>
            <Step>
              <StepNumber>2</StepNumber>
              <StepTitle>Choose Doctor</StepTitle>
              <StepDescription>Select from our network of specialists</StepDescription>
            </Step>
            <Step>
              <StepNumber>3</StepNumber>
              <StepTitle>Book Appointment</StepTitle>
              <StepDescription>Schedule at your convenience</StepDescription>
            </Step>
            <Step>
              <StepNumber>4</StepNumber>
              <StepTitle>Video Consult</StepTitle>
              <StepDescription>Connect via secure video call</StepDescription>
            </Step>
          </Steps>
        </HowItWorks>
      </div>
    </TelemedicineContainer>
  );
};

const TelemedicineContainer = styled.div`
  padding: 2rem 0;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  
  h1 {
    font-size: 2.5rem;
    color: var(--dark);
    margin-bottom: 1rem;
  }
  
  p {
    color: var(--gray);
    font-size: 1.125rem;
    max-width: 600px;
    margin: 0 auto;
  }
`;

const ServicesSection = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
`;

const ServiceCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: var(--border-radius);
  text-align: center;
  box-shadow: var(--shadow);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
  }
`;

const ServiceIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const ServiceTitle = styled.h3`
  color: var(--dark);
  margin-bottom: 1rem;
`;

const ServiceDescription = styled.p`
  color: var(--gray);
  line-height: 1.6;
`;

const DoctorsSection = styled.div`
  margin-bottom: 4rem;
`;

const HowItWorks = styled.div`
  text-align: center;
  
  h2 {
    font-size: 2rem;
    color: var(--dark);
    margin-bottom: 3rem;
  }
`;

const Steps = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
`;

const Step = styled.div`
  position: relative;
  
  &:not(:last-child):after {
    content: '';
    position: absolute;
    top: 40px;
    right: -25px;
    width: 50px;
    height: 2px;
    background: var(--light-gray);
    
    @media (max-width: 768px) {
      display: none;
    }
  }
`;

const StepNumber = styled.div`
  width: 80px;
  height: 80px;
  background: var(--primary);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: bold;
  margin: 0 auto 1rem;
`;

const StepTitle = styled.h3`
  color: var(--dark);
  margin-bottom: 0.5rem;
`;

const StepDescription = styled.p`
  color: var(--gray);
`;

export default Telemedicine;