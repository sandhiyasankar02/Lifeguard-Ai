import React, { useState, useContext } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import { toast } from 'react-toastify';
import styled from 'styled-components';

const Auth = () => {
  const [searchParams] = useSearchParams();
  const isRegister = searchParams.get('register') === 'true';
  const [isLogin, setIsLogin] = useState(!isRegister);
  
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    confirmPassword: '',
    userType: 'patient'
  });
  
  const { login, register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const result = await login(loginData.email, loginData.password);
    if (result.success) {
      toast.success('Login successful!');
      navigate('/dashboard');
    } else {
      toast.error(result.message || 'Login failed');
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    
    if (registerData.password !== registerData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    const userData = {
      name: registerData.name,
      email: registerData.email,
      password: registerData.password,
      userType: registerData.userType
    };
    
    const result = await register(userData);
    if (result.success) {
      toast.success('Registration successful!');
      navigate('/dashboard');
    } else {
      toast.error(result.message || 'Registration failed');
    }
  };

  return (
    <AuthContainer>
      <div className="container">
        <AuthCard>
          <AuthHeader>
            <AuthTitle>{isLogin ? 'Login' : 'Create Account'}</AuthTitle>
            <AuthToggle>
              <ToggleButton 
                active={isLogin} 
                onClick={() => setIsLogin(true)}
              >
                Login
              </ToggleButton>
              <ToggleButton 
                active={!isLogin} 
                onClick={() => setIsLogin(false)}
              >
                Register
              </ToggleButton>
            </AuthToggle>
          </AuthHeader>

          {isLogin ? (
            <LoginForm onSubmit={handleLoginSubmit}>
              <FormGroup>
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  value={loginData.email}
                  onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                  placeholder="Enter your email"
                  required
                />
              </FormGroup>

              <FormGroup>
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                  placeholder="Enter your password"
                  required
                />
              </FormGroup>

              <SubmitButton type="submit">Login</SubmitButton>

              <ForgotPassword>
                <a href="#">Forgot password?</a>
              </ForgotPassword>
            </LoginForm>
          ) : (
            <RegisterForm onSubmit={handleRegisterSubmit}>
              <FormGroup>
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  value={registerData.name}
                  onChange={(e) => setRegisterData({...registerData, name: e.target.value})}
                  placeholder="Enter your full name"
                  required
                />
              </FormGroup>

              <FormGroup>
                <label htmlFor="regEmail">Email Address</label>
                <input
                  id="regEmail"
                  type="email"
                  value={registerData.email}
                  onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
                  placeholder="Enter your email"
                  required
                />
              </FormGroup>

              <FormGroup>
                <label htmlFor="userType">I am a:</label>
                <select
                  id="userType"
                  value={registerData.userType}
                  onChange={(e) => setRegisterData({...registerData, userType: e.target.value})}
                >
                  <option value="patient">Patient</option>
                  <option value="doctor">Doctor</option>
                  <option value="healthcare">Healthcare Professional</option>
                </select>
              </FormGroup>

              <FormGroup>
                <label htmlFor="regPassword">Password</label>
                <input
                  id="regPassword"
                  type="password"
                  value={registerData.password}
                  onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
                  placeholder="Create a password"
                  required
                />
              </FormGroup>

              <FormGroup>
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={registerData.confirmPassword}
                  onChange={(e) => setRegisterData({...registerData, confirmPassword: e.target.value})}
                  placeholder="Confirm your password"
                  required
                />
              </FormGroup>

              <SubmitButton type="submit">Create Account</SubmitButton>

              <Terms>
                By creating an account, you agree to our 
                <a href="#"> Terms of Service</a> and 
                <a href="#"> Privacy Policy</a>
              </Terms>
            </RegisterForm>
          )}
        </AuthCard>
      </div>
    </AuthContainer>
  );
};

const AuthContainer = styled.div`
  min-height: calc(100vh - 200px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 0;
`;

const AuthCard = styled.div`
  background: white;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  padding: 3rem;
  max-width: 500px;
  width: 100%;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 2rem;
  }
`;

const AuthHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const AuthTitle = styled.h1`
  font-size: 2rem;
  color: var(--dark);
  margin-bottom: 1.5rem;
`;

const AuthToggle = styled.div`
  display: flex;
  border: 1px solid var(--light-gray);
  border-radius: var(--border-radius);
  overflow: hidden;
  margin-bottom: 2rem;
`;

const ToggleButton = styled.button`
  flex: 1;
  padding: 1rem;
  background: ${props => props.active ? 'var(--primary)' : 'transparent'};
  color: ${props => props.active ? 'white' : 'var(--gray)'};
  border: none;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: ${props => props.active ? 'var(--primary-dark)' : '#f8f9fa'};
  }
`;

const LoginForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const RegisterForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormGroup = styled.div`
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: var(--dark);
  }

  input, select {
    width: 100%;
    padding: 0.75rem 1rem;
    border: 1px solid var(--light-gray);
    border-radius: var(--border-radius);
    font-size: 1rem;
    transition: border-color 0.3s;

    &:focus {
      outline: none;
      border-color: var(--primary);
    }
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 1rem;
  background: var(--primary);
  color: white;
  border: none;
  border-radius: var(--border-radius);
  font-size: 1.125rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background: var(--primary-dark);
  }
`;

const ForgotPassword = styled.div`
  text-align: center;
  margin-top: 1rem;

  a {
    color: var(--primary);
    text-decoration: none;
    font-size: 0.875rem;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const Terms = styled.div`
  text-align: center;
  font-size: 0.875rem;
  color: var(--gray);
  margin-top: 1rem;

  a {
    color: var(--primary);
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

export default Auth;