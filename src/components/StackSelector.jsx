import React from 'react';

/**
 * Component for selecting tech stacks to compare
 * Allows users to select 2-3 stacks from available options
 */
const StackSelector = ({ selectedStacks, onStackChange }) => {
  const availableStacks = [
    { key: 'mern', name: 'MERN Stack', description: 'MongoDB, Express, React, Node.js' },
    { key: 'django', name: 'Django + React', description: 'Django backend with React frontend' },
    { key: 'nextjs', name: 'Next.js + Firebase', description: 'Next.js with Firebase backend services' }
  ];

  const handleStackToggle = (stackKey) => {
    const newSelection = selectedStacks.includes(stackKey)
      ? selectedStacks.filter(key => key !== stackKey)
      : [...selectedStacks, stackKey];
    
    onStackChange(newSelection);
  };

  const isSelectionValid = selectedStacks.length >= 2 && selectedStacks.length <= 3;
  const canSelectMore = selectedStacks.length < 3;

  return (
    <div className="form-section">
      <h2>Select Tech Stacks to Compare</h2>
      <p>Choose 2-3 tech stacks to compare based on your project requirements.</p>
      
      <div className="checkbox-group">
        {availableStacks.map(stack => (
          <div key={stack.key} className="checkbox-item">
            <input
              type="checkbox"
              id={stack.key}
              checked={selectedStacks.includes(stack.key)}
              onChange={() => handleStackToggle(stack.key)}
              disabled={!selectedStacks.includes(stack.key) && !canSelectMore}
            />
            <label htmlFor={stack.key}>
              <strong>{stack.name}</strong>
              <br />
              <small>{stack.description}</small>
            </label>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '15px', fontSize: '14px', color: '#666' }}>
        {selectedStacks.length === 0 && "Select at least 2 stacks to compare"}
        {selectedStacks.length === 1 && "Select at least 1 more stack"}
        {selectedStacks.length >= 2 && selectedStacks.length <= 3 && 
          `✓ ${selectedStacks.length} stacks selected - ready to compare`}
        {selectedStacks.length > 3 && "Maximum 3 stacks can be compared"}
      </div>
    </div>
  );
};

export default StackSelector;