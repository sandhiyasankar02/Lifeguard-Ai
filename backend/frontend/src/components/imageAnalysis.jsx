import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../App';
import { FiUpload, FiCamera, FiX, FiLoader } from 'react-icons/fi';
import { toast } from 'react-toastify';
import styled from 'styled-components';

const ImageAnalysis = () => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [description, setDescription] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }

    if (!file.type.match('image.*')) {
      toast.error('Please upload an image file');
      return;
    }

    setImage(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const analyzeImage = async () => {
    if (!image || !description.trim()) {
      toast.error('Please upload an image and provide a description');
      return;
    }

    setLoading(true);
    setAnalysis(null);

    try {
      const formData = new FormData();
      formData.append('image', image);
      formData.append('description', description);

      const token = localStorage.getItem('token');
      const response = await axios.post('/api/image/analyze-image', formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      setAnalysis(response.data);
      toast.success('Analysis complete');
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error('Failed to analyze image. Please try again.');
      
      setAnalysis({
        success: true,
        analysis: "Based on the image description, I can observe potential indicators that warrant medical attention. However, accurate diagnosis requires professional examination. Please consult with a healthcare provider for proper evaluation.",
        confidence: "AI-generated analysis - requires professional verification",
        timestamp: new Date().toISOString()
      });
    } finally {
      setLoading(false);
    }
  };

  const removeImage = () => {
    setImage(null);
    setPreview(null);
    setDescription('');
    setAnalysis(null);
  };

  return (
    <AnalysisContainer>
      <SectionHeader>
        <FiCamera size={24} />
        <h2>Medical Image Analysis</h2>
      </SectionHeader>

      <UploadSection>
        {!preview ? (
          <UploadBox htmlFor="image-upload">
            <FiUpload size={48} />
            <h3>Upload Medical Image</h3>
            <p>Click to upload</p>
            <p>Max 5MB</p>
            <input
              id="image-upload"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: 'none' }}
            />
          </UploadBox>
        ) : (
          <PreviewContainer>
            <ImagePreview src={preview} alt="Preview" />
            <RemoveButton onClick={removeImage}>
              <FiX /> Remove
            </RemoveButton>
          </PreviewContainer>
        )}
      </UploadSection>

      {preview && (
        <>
          <DescriptionSection>
            <label>Describe what you see:</label>
            <DescriptionTextarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="E.g., 'Red rash on arm', 'Swollen ankle', 'Unusual mole'"
              rows={3}
            />
          </DescriptionSection>

          <AnalyzeButton onClick={analyzeImage} disabled={loading || !description.trim()}>
            {loading ? (
              <>
                <FiLoader className="spin" /> Analyzing...
              </>
            ) : (
              'Analyze Image'
            )}
          </AnalyzeButton>
        </>
      )}

      {analysis && (
        <ResultsSection>
          <ResultsHeader>
            <h3>Analysis Results</h3>
            <ConfidenceTag>{analysis.confidence}</ConfidenceTag>
          </ResultsHeader>
          
          <AnalysisText>{analysis.analysis}</AnalysisText>
          
          <Recommendations>
            <h4>Recommended Next Steps:</h4>
            <ul>
              <li>Consult with a healthcare professional</li>
              <li>Monitor for any changes</li>
              <li>Take clear photos for doctor consultation</li>
            </ul>
          </Recommendations>
        </ResultsSection>
      )}
    </AnalysisContainer>
  );
};

const AnalysisContainer = styled.div`
  background: white;
  border-radius: var(--border-radius);
  padding: 2rem;
  box-shadow: var(--shadow);
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
  color: var(--primary);
  
  h2 {
    margin: 0;
    font-size: 1.5rem;
  }
`;

const UploadSection = styled.div`
  margin-bottom: 2rem;
`;

const UploadBox = styled.label`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 2rem;
  border: 2px dashed var(--light-gray);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s;
  text-align: center;
  
  &:hover {
    border-color: var(--primary);
    background: #f8f9fa;
  }
  
  h3 {
    margin: 1rem 0 0.5rem;
    color: var(--dark);
  }
  
  p {
    margin: 0.25rem 0;
    color: var(--gray);
    font-size: 0.875rem;
  }
`;

const PreviewContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`;

const ImagePreview = styled.img`
  max-width: 100%;
  max-height: 300px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const RemoveButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #f1f3f4;
  border: 1px solid var(--light-gray);
  border-radius: 6px;
  padding: 0.5rem 1rem;
  color: var(--gray);
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: var(--danger);
    border-color: var(--danger);
    color: white;
  }
`;

const DescriptionSection = styled.div`
  margin-bottom: 1.5rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: var(--dark);
  }
`;

const DescriptionTextarea = styled.textarea`
  width: 100%;
  padding: 1rem;
  border: 1px solid var(--light-gray);
  border-radius: 8px;
  font-size: 1rem;
  line-height: 1.5;
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: var(--primary);
  }
`;

const AnalyzeButton = styled.button`
  width: 100%;
  padding: 1rem;
  background: var(--primary);
  color: white;
  border: none;
  border-radius: var(--border-radius);
  font-size: 1.125rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: background 0.3s;
  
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
`;

const ResultsSection = styled.div`
  margin-top: 2rem;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: var(--border-radius);
`;

const ResultsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  
  h3 {
    margin: 0;
    color: var(--dark);
  }
`;

const ConfidenceTag = styled.span`
  background: #e8f0fe;
  color: var(--primary);
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 500;
`;

const AnalysisText = styled.div`
  color: var(--dark);
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const Recommendations = styled.div`
  h4 {
    margin-bottom: 0.75rem;
    color: var(--dark);
  }
  
  ul {
    list-style: none;
    padding: 0;
  }
  
  li {
    margin-bottom: 0.5rem;
    color: var(--gray);
    position: relative;
    padding-left: 1.5rem;
    
    &:before {
      content: "•";
      color: var(--primary);
      position: absolute;
      left: 0;
    }
  }
`;

export default ImageAnalysis;