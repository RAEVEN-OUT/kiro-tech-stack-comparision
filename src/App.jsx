import React, { useState } from 'react';
import StackSelector from './components/StackSelector';
import ConstraintForm from './components/ConstraintForm';
import ComparisonResult from './components/ComparisonResult';
import Recommendation from './components/Recommendation';
import { TechStackEvaluator } from './logic/evaluator';

/**
 * Main application component
 * Orchestrates the tech stack comparison workflow
 */
function App() {
  // State for selected tech stacks
  const [selectedStacks, setSelectedStacks] = useState([]);
  
  // State for user constraints
  const [constraints, setConstraints] = useState({
    projectSize: '',
    teamSize: '',
    budgetSensitivity: '',
    timeToMarket: '',
    scalabilityRequirement: '',
    backendComplexity: ''
  });

  // State for comparison results
  const [results, setResults] = useState(null);
  const [recommendationText, setRecommendationText] = useState('');

  // Initialize evaluator
  const evaluator = new TechStackEvaluator();

  // Check if form is ready for comparison
  const isReadyToCompare = () => {
    const hasValidStacks = selectedStacks.length >= 2 && selectedStacks.length <= 3;
    const hasAllConstraints = Object.values(constraints).every(value => value !== '');
    return hasValidStacks && hasAllConstraints;
  };

  // Handle comparison execution
  const handleCompare = () => {
    if (!isReadyToCompare()) {
      alert('Please select 2-3 tech stacks and complete all requirements before comparing.');
      return;
    }

    // Evaluate selected stacks
    const evaluationResults = evaluator.evaluate(selectedStacks, constraints);
    
    // Generate recommendation text
    const recommendation = evaluator.generateRecommendation(evaluationResults, constraints);
    
    // Update state
    setResults(evaluationResults);
    setRecommendationText(recommendation);

    // Scroll to results
    setTimeout(() => {
      const resultsSection = document.querySelector('.results-section');
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // Reset comparison
  const handleReset = () => {
    setResults(null);
    setRecommendationText('');
    setSelectedStacks([]);
    setConstraints({
      projectSize: '',
      teamSize: '',
      budgetSensitivity: '',
      timeToMarket: '',
      scalabilityRequirement: '',
      backendComplexity: ''
    });
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Tech Stack Comparison Tool</h1>
        <p>
          Make informed decisions about your technology stack based on your project requirements.
          Compare MERN, Django + React, and Next.js + Firebase to find the best fit.
        </p>
      </div>

      {/* Stack Selection */}
      <StackSelector 
        selectedStacks={selectedStacks}
        onStackChange={setSelectedStacks}
      />

      {/* Constraint Form */}
      <ConstraintForm 
        constraints={constraints}
        onConstraintChange={setConstraints}
      />

      {/* Compare Button */}
      <div style={{ textAlign: 'center', margin: '30px 0' }}>
        <button 
          className="compare-button"
          onClick={handleCompare}
          disabled={!isReadyToCompare()}
        >
          Compare Tech Stacks
        </button>
        
        {results && (
          <button 
            className="compare-button"
            onClick={handleReset}
            style={{ marginLeft: '15px', background: '#95a5a6' }}
          >
            Start Over
          </button>
        )}
      </div>

      {/* Results Section */}
      {results && (
        <div className="results-section">
          <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#2c3e50' }}>
            Comparison Results
          </h2>

          {/* Recommendation */}
          <Recommendation 
            results={results}
            constraints={constraints}
            recommendationText={recommendationText}
          />

          {/* Individual Stack Results */}
          <div style={{ marginTop: '30px' }}>
            <h3 style={{ marginBottom: '20px', color: '#2c3e50' }}>
              Detailed Analysis
            </h3>
            {results.map((result, index) => (
              <ComparisonResult 
                key={result.key}
                result={result}
              />
            ))}
          </div>

          {/* Scoring Explanation */}
          <div style={{ 
            background: '#f8f9fa', 
            padding: '20px', 
            borderRadius: '8px',
            marginTop: '30px',
            border: '1px solid #dee2e6'
          }}>
            <h4 style={{ marginBottom: '15px', color: '#2c3e50' }}>
              How Scoring Works
            </h4>
            <div style={{ fontSize: '14px', lineHeight: '1.6', color: '#666' }}>
              <p><strong>Scoring System:</strong></p>
              <ul style={{ marginLeft: '20px', marginBottom: '15px' }}>
                <li>Perfect match with your constraint: +2 points</li>
                <li>Partial match: +1 point</li>
                <li>Conflict with your constraint: -2 points</li>
                <li>Some constraints are weighted higher based on impact</li>
              </ul>
              <p>
                <strong>Why this approach?</strong> Instead of giving generic advice, we evaluate each stack 
                against your specific requirements. The scoring reflects real-world trade-offs that experienced 
                developers consider when choosing technologies.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;