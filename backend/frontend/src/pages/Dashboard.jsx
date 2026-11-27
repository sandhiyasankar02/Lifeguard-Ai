import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../App';
import { FiCalendar, FiClock, FiVideo, FiFileText, FiSettings } from 'react-icons/fi';
import styled from 'styled-components';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      doctor: 'Dr. Sarah Johnson',
      date: '2024-01-15',
      time: '10:30 AM',
      type: 'Video Consultation',
      status: 'Upcoming'
    },
    {
      id: 2,
      doctor: 'Dr. Michael Chen',
      date: '2024-01-10',
      time: '2:00 PM',
      type: 'Follow-up',
      status: 'Completed'
    }
  ]);

  if (!user) {
    return <div>Please login to access dashboard</div>;
  }

  return (
    <DashboardContainer>
      <div className="container">
        <DashboardHeader>
          <h1>Welcome back, {user.name}!</h1>
          <p>Here's your healthcare overview</p>
        </DashboardHeader>

        <DashboardGrid>
          <StatsSection>
            <StatCard>
              <StatIcon>
                <FiCalendar />
              </StatIcon>
              <StatContent>
                <StatNumber>2</StatNumber>
                <StatLabel>Upcoming Appointments</StatLabel>
              </StatContent>
            </StatCard>

            <StatCard>
              <StatIcon>
                <FiVideo />
              </StatIcon>
              <StatContent>
                <StatNumber>5</StatNumber>
                <StatLabel>Total Consultations</StatLabel>
              </StatContent>
            </StatCard>

            <StatCard>
              <StatIcon>
                <FiFileText />
              </StatIcon>
              <StatContent>
                <StatNumber>12</StatNumber>
                <StatLabel>Medical Records</StatLabel>
              </StatContent>
            </StatCard>

            <StatCard>
              <StatIcon>
                <FiClock />
              </StatIcon>
              <StatContent>
                <StatNumber>24/7</StatNumber>
                <StatLabel>AI Assistant Available</StatLabel>
              </StatContent>
            </StatCard>
          </StatsSection>

          <AppointmentsSection>
            <SectionHeader>
              <h2>Upcoming Appointments</h2>
              <NewAppointmentButton>New Appointment</NewAppointmentButton>
            </SectionHeader>

            <AppointmentsList>
              {appointments.map(appointment => (
                <AppointmentCard key={appointment.id}>
                  <AppointmentHeader>
                    <DoctorName>{appointment.doctor}</DoctorName>
                    <AppointmentStatus status={appointment.status}>
                      {appointment.status}
                    </AppointmentStatus>
                  </AppointmentHeader>
                  
                  <AppointmentDetails>
                    <DetailItem>
                      <FiCalendar />
                      <span>{appointment.date}</span>
                    </DetailItem>
                    <DetailItem>
                      <FiClock />
                      <span>{appointment.time}</span>
                    </DetailItem>
                    <DetailItem>
                      <FiVideo />
                      <span>{appointment.type}</span>
                    </DetailItem>
                  </AppointmentDetails>

                  <AppointmentActions>
                    <ActionButton primary>Join Call</ActionButton>
                    <ActionButton>Reschedule</ActionButton>
                    <ActionButton danger>Cancel</ActionButton>
                  </AppointmentActions>
                </AppointmentCard>
              ))}
            </AppointmentsList>
          </AppointmentsSection>

          <QuickActionsSection>
            <SectionHeader>
              <h2>Quick Actions</h2>
            </SectionHeader>
            
            <QuickActions>
              <ActionCard>
                <ActionIcon>💬</ActionIcon>
                <ActionTitle>Chat with AI</ActionTitle>
                <ActionDescription>Get instant medical advice</ActionDescription>
              </ActionCard>

              <ActionCard>
                <ActionIcon>🖼️</ActionIcon>
                <ActionTitle>Image Analysis</ActionTitle>
                <ActionDescription>Upload medical images</ActionDescription>
              </ActionCard>

              <ActionCard>
                <ActionIcon>📋</ActionIcon>
                <ActionTitle>Medical Records</ActionTitle>
                <ActionDescription>View your health history</ActionDescription>
              </ActionCard>

              <ActionCard>
                <ActionIcon>
                  <FiSettings />
                </ActionIcon>
                <ActionTitle>Settings</ActionTitle>
                <ActionDescription>Update preferences</ActionDescription>
              </ActionCard>
            </QuickActions>
          </QuickActionsSection>
        </DashboardGrid>
      </div>
    </DashboardContainer>
  );
};

const DashboardContainer = styled.div`
  padding: 2rem 0;
`;

const DashboardHeader = styled.div`
  margin-bottom: 3rem;
  
  h1 {
    font-size: 2.5rem;
    color: var(--dark);
    margin-bottom: 0.5rem;
  }
  
  p {
    color: var(--gray);
    font-size: 1.125rem;
  }
`;

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
`;

const StatsSection = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
`;

const StatCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
  }
`;

const StatIcon = styled.div`
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
`;

const StatContent = styled.div`
  flex: 1;
`;

const StatNumber = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: var(--dark);
  margin-bottom: 0.25rem;
`;

const StatLabel = styled.div`
  color: var(--gray);
  font-size: 0.875rem;
`;

const AppointmentsSection = styled.div`
  background: white;
  padding: 2rem;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  
  h2 {
    margin: 0;
    color: var(--dark);
    font-size: 1.5rem;
  }
`;

const NewAppointmentButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: var(--primary);
  color: white;
  border: none;
  border-radius: var(--border-radius);
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
  
  &:hover {
    background: var(--primary-dark);
  }
`;

const AppointmentsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const AppointmentCard = styled.div`
  border: 1px solid var(--light-gray);
  border-radius: var(--border-radius);
  padding: 1.5rem;
  transition: border-color 0.3s;
  
  &:hover {
    border-color: var(--primary);
  }
`;

const AppointmentHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const DoctorName = styled.h3`
  margin: 0;
  color: var(--dark);
  font-size: 1.25rem;
`;

const AppointmentStatus = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 500;
  background: ${props => 
    props.status === 'Upcoming' ? '#e8f0fe' : 
    props.status === 'Completed' ? '#e8f5e9' : '#ffebee'};
  color: ${props => 
    props.status === 'Upcoming' ? 'var(--primary)' : 
    props.status === 'Completed' ? '#2e7d32' : '#c62828'};
`;

const AppointmentDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const DetailItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--gray);
  
  svg {
    color: var(--primary);
  }
`;

const AppointmentActions = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const ActionButton = styled.button`
  padding: 0.5rem 1rem;
  background: ${props => 
    props.primary ? 'var(--primary)' : 
    props.danger ? 'var(--danger)' : 'transparent'};
  color: ${props => 
    props.primary ? 'white' : 
    props.danger ? 'white' : 'var(--primary)'};
  border: ${props => 
    props.primary || props.danger ? 'none' : '1px solid var(--primary)'};
  border-radius: var(--border-radius);
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    background: ${props => 
      props.primary ? 'var(--primary-dark)' : 
      props.danger ? '#d32f2f' : 'rgba(26, 115, 232, 0.05)'};
  }
`;

const QuickActionsSection = styled.div`
  background: white;
  padding: 2rem;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
`;

const QuickActions = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
`;

const ActionCard = styled.div`
  border: 1px solid var(--light-gray);
  border-radius: var(--border-radius);
  padding: 1.5rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    border-color: var(--primary);
    transform: translateY(-4px);
  }
`;

const ActionIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const ActionTitle = styled.h3`
  margin: 0 0 0.5rem 0;
  color: var(--dark);
`;

const ActionDescription = styled.p`
  color: var(--gray);
  font-size: 0.875rem;
  margin: 0;
`;

export default Dashboard;