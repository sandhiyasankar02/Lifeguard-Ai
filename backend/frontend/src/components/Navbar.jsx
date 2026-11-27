import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiUser, FiLogOut } from 'react-icons/fi';
import styled from 'styled-components';
import { AuthContext } from '../App';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Nav>
      <NavContainer>
        <Logo>
          <Link to="/">
            <LogoIcon>🩺</LogoIcon>
            <LogoText>Lifeguard AI</LogoText>
          </Link>
        </Logo>

        <NavLinks className={isMenuOpen ? 'active' : ''}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/telemedicine">Telemedicine</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          
          {user ? (
            <UserMenu>
              <UserInfo>
                <FiUser />
                <span>{user.name}</span>
              </UserInfo>
              <LogoutButton onClick={handleLogout}>
                <FiLogOut /> Logout
              </LogoutButton>
            </UserMenu>
          ) : (
            <AuthButtons>
              <Link to="/auth">
                <LoginButton>Login</LoginButton>
              </Link>
              <Link to="/auth?register=true">
                <SignupButton>Sign Up</SignupButton>
              </Link>
            </AuthButtons>
          )}
        </NavLinks>

        <MobileToggle onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </MobileToggle>
      </NavContainer>
    </Nav>
  );
};

const Nav = styled.nav`
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: 100;
`;

const NavContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.div`
  a {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
    color: var(--primary);
    font-weight: 700;
    font-size: 1.5rem;
  }
`;

const LogoIcon = styled.span`
  font-size: 2rem;
`;

const LogoText = styled.span`
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 768px) {
    position: fixed;
    top: 70px;
    left: 0;
    right: 0;
    background: white;
    flex-direction: column;
    padding: 2rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transform: translateY(-100%);
    opacity: 0;
    transition: all 0.3s ease;
    pointer-events: none;

    &.active {
      transform: translateY(0);
      opacity: 1;
      pointer-events: all;
    }
  }
`;

const NavLink = styled(Link)`
  color: var(--gray);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s;

  &:hover {
    color: var(--primary);
  }
`;

const AuthButtons = styled.div`
  display: flex;
  gap: 1rem;
`;

const LoginButton = styled.button`
  padding: 0.5rem 1.5rem;
  background: transparent;
  border: 2px solid var(--primary);
  color: var(--primary);
  border-radius: var(--border-radius);
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;

  &:hover {
    background: rgba(26, 115, 232, 0.05);
  }
`;

const SignupButton = styled.button`
  padding: 0.5rem 1.5rem;
  background: var(--primary);
  border: none;
  color: white;
  border-radius: var(--border-radius);
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;

  &:hover {
    background: var(--primary-dark);
  }
`;

const UserMenu = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--gray);
`;

const LogoutButton = styled.button`
  padding: 0.5rem 1rem;
  background: var(--danger);
  color: white;
  border: none;
  border-radius: var(--border-radius);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;

  &:hover {
    background: #d32f2f;
  }
`;

const MobileToggle = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--gray);
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

export default Navbar;