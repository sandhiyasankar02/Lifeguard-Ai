import React, { useState, useEffect } from 'react';
import { FiStar, FiClock, FiVideo, FiCheckCircle } from 'react-icons/fi';
import styled from 'styled-components';

const DoctorList = () => {
  const [doctors, setDoctors] = useState([
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "General Practitioner",
      rating: 4.9,
      experience: "12 years",
      available: true,
      nextAvailable: "10:30 AM"
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Dermatologist",
      rating: 4.8,
      experience: "8 years",
      available: true,
      nextAvailable: "11:15 AM"
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialty: "Pediatrician",
      rating: 4.7,
      experience: "10 years",
      available: false,
      nextAvailable: "2:00 PM"
    },
    {
      id: 4,
      name: "Dr. Robert Williams",
      specialty: "Cardiologist",
      rating: 4.9,
      experience: "15 years",
      available: true,
      nextAvailable: "1:30 PM"
    }
  ]);

  const [selectedSpecialty, setSelectedSpecialty] = useState('all');

  const specialties = [
    'all', 'General Practitioner', 'Dermatologist', 'Pediatrician', 
    'Cardiologist', 'Psychiatrist', 'Orthopedic'
  ];

  const filteredDoctors = selectedSpecialty === 'all' 
    ? doctors 
    : doctors.filter(doctor => doctor.specialty === selectedSpecialty);

  const handleBookAppointment = (doctorId) => {
    alert(`Booking appointment with doctor ${doctorId}. This would open a booking modal in a real application.`);
  };

  return (
    <DoctorsContainer>
      <Header>
        <Title>Available Doctors</Title>
        <SpecialtyFilter>
          <label>Filter by specialty:</label>
          <Select 
            value={selectedSpecialty} 
            onChange={(e) => setSelectedSpecialty(e.target.value)}
          >
            {specialties.map(specialty => (
              <option key={specialty} value={specialty}>
                {specialty === 'all' ? 'All Specialties' : specialty}
              </option>
            ))}
          </Select>
        </SpecialtyFilter>
      </Header>

      <DoctorsGrid>
        {filteredDoctors.map(doctor => (
          <DoctorCard key={doctor.id}>
            <DoctorHeader>
              <DoctorAvatar>
                {doctor.name.charAt(0)}
              </DoctorAvatar>
              <DoctorInfo>
                <DoctorName>{doctor.name}</DoctorName>
                <DoctorSpecialty>{doctor.specialty}</DoctorSpecialty>
                <Rating>
                  <FiStar /> {doctor.rating}
                  <Experience>{doctor.experience} experience</Experience>
                </Rating>
              </DoctorInfo>
            </DoctorHeader>

            <DoctorDetails>
              <DetailItem>
                <FiClock />
                <span>Next available: {doctor.nextAvailable}</span>
              </DetailItem>
              <DetailItem>
                <FiVideo />
                <span>Video consultations available</span>
              </DetailItem>
              <Availability available={doctor.available}>
                {doctor.available ? (
                  <>
                    <FiCheckCircle /> Available now
                  </>
                ) : (
                  "Busy"
                )}
              </Availability>
            </DoctorDetails>

            <BookButton 
              onClick={() => handleBookAppointment(doctor.id)}
              disabled={!doctor.available}
            >
              Book Appointment
            </BookButton>
          </DoctorCard>
        ))}
      </DoctorsGrid>

      <NoResults>
        {filteredDoctors.length === 0 && (
          <p>No doctors found for the selected specialty.</p>
        )}
      </NoResults>
    </DoctorsContainer>
  );
};

const DoctorsContainer = styled.div`
  padding: 2rem;
  background: white;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
`;

const Title = styled.h2`
  margin: 0;
  color: var(--dark);
  font-size: 1.75rem;
`;

const SpecialtyFilter = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  
  label {
    color: var(--gray);
    font-weight: 500;
  }
`;

const Select = styled.select`
  padding: 0.5rem 1rem;
  border: 1px solid var(--light-gray);
  border-radius: var(--border-radius);
  background: white;
  color: var(--dark);
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: var(--primary);
  }
`;

const DoctorsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const DoctorCard = styled.div`
  background: white;
  border: 1px solid var(--light-gray);
  border-radius: var(--border-radius);
  padding: 1.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: var(--primary);
    box-shadow: 0 8px 24px rgba(26, 115, 232, 0.12);
  }
`;

const DoctorHeader = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const DoctorAvatar = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  flex-shrink: 0;
`;

const DoctorInfo = styled.div`
  flex: 1;
`;

const DoctorName = styled.h3`
  margin: 0 0 0.25rem 0;
  color: var(--dark);
  font-size: 1.25rem;
`;

const DoctorSpecialty = styled.div`
  color: var(--primary);
  font-weight: 500;
  margin-bottom: 0.5rem;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--warning);
  font-weight: 500;
`;

const Experience = styled.span`
  color: var(--gray);
  font-size: 0.875rem;
  font-weight: normal;
  margin-left: 1rem;
`;

const DoctorDetails = styled.div`
  margin-bottom: 1.5rem;
`;

const DetailItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  color: var(--gray);
  font-size: 0.875rem;
`;

const Availability = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 500;
  background: ${props => props.available ? '#e8f5e9' : '#ffebee'};
  color: ${props => props.available ? '#2e7d32' : '#c62828'};
`;

const BookButton = styled.button`
  width: 100%;
  padding: 0.75rem;
  background: var(--primary);
  color: white;
  border: none;
  border-radius: var(--border-radius);
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
  
  &:hover:not(:disabled) {
    background: var(--primary-dark);
  }
  
  &:disabled {
    background: var(--light-gray);
    color: var(--gray);
    cursor: not-allowed;
  }
`;

const NoResults = styled.div`
  text-align: center;
  padding: 2rem;
  color: var(--gray);
  
  p {
    font-size: 1.125rem;
  }
`;

export default DoctorList;