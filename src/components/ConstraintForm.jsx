import React from 'react';

/**
 * Component for collecting user constraints/requirements
 * Uses radio buttons and dropdowns for constraint selection
 */
const ConstraintForm = ({ constraints, onConstraintChange }) => {
  const constraintOptions = {
    projectSize: {
      label: "Project Size",
      description: "Expected scope and complexity of your project",
      options: [
        { value: 'small', label: 'Small', description: 'Simple app, few features' },
        { value: 'medium', label: 'Medium', description: 'Multi-feature app, moderate complexity' },
        { value: 'large', label: 'Large', description: 'Enterprise app, many features' }
      ]
    },
    teamSize: {
      label: "Team Size",
      description: "Number of developers working on the project",
      options: [
        { value: 'solo', label: 'Solo', description: 'Working alone' },
        { value: 'small team', label: 'Small Team', description: '2-5 developers' },
        { value: 'large team', label: 'Large Team', description: '6+ developers' }
      ]
    },
    budgetSensitivity: {
      label: "Budget Sensitivity",
      description: "How important are cost considerations?",
      options: [
        { value: 'low', label: 'Low', description: 'Budget is not a major concern' },
        { value: 'medium', label: 'Medium', description: 'Moderate budget constraints' },
        { value: 'high', label: 'High', description: 'Very budget-conscious' }
      ]
    },
    timeToMarket: {
      label: "Time to Market",
      description: "How quickly do you need to launch?",
      options: [
        { value: 'fast', label: 'Fast', description: 'Need to launch quickly' },
        { value: 'normal', label: 'Normal', description: 'Standard development timeline' }
      ]
    },
    scalabilityRequirement: {
      label: "Scalability Requirement",
      description: "Expected user growth and traffic",
      options: [
        { value: 'low', label: 'Low', description: 'Limited user growth expected' },
        { value: 'high', label: 'High', description: 'Expecting significant growth' }
      ]
    },
    backendComplexity: {
      label: "Backend Complexity",
      description: "Complexity of your backend requirements",
      options: [
        { value: 'simple', label: 'Simple', description: 'Basic CRUD operations' },
        { value: 'complex', label: 'Complex', description: 'Complex business logic, integrations' }
      ]
    }
  };

  const handleConstraintChange = (constraintType, value) => {
    onConstraintChange({
      ...constraints,
      [constraintType]: value
    });
  };

  const isFormComplete = () => {
    return Object.keys(constraintOptions).every(key => constraints[key]);
  };

  return (
    <div className="form-section">
      <h2>Project Requirements</h2>
      <p>Tell us about your project constraints to get personalized recommendations.</p>

      {Object.entries(constraintOptions).map(([constraintType, config]) => (
        <div key={constraintType} className="form-group">
          <label>{config.label}</label>
          <p style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
            {config.description}
          </p>
          
          <div className="radio-group">
            {config.options.map(option => (
              <div key={option.value} className="radio-item">
                <input
                  type="radio"
                  id={`${constraintType}-${option.value}`}
                  name={constraintType}
                  value={option.value}
                  checked={constraints[constraintType] === option.value}
                  onChange={(e) => handleConstraintChange(constraintType, e.target.value)}
                />
                <label htmlFor={`${constraintType}-${option.value}`}>
                  <strong>{option.label}</strong>
                  <br />
                  <small style={{ color: '#666' }}>{option.description}</small>
                </label>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
        {isFormComplete() 
          ? "✓ All requirements specified - ready to compare!" 
          : `Please complete all ${Object.keys(constraintOptions).length} requirement sections`
        }
      </div>
    </div>
  );
};

export default ConstraintForm;