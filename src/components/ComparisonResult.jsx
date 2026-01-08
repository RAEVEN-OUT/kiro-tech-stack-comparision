import React from 'react';

/**
 * Component for displaying individual tech stack evaluation results
 * Shows pros, cons, trade-offs, and best fit explanation
 */
const ComparisonResult = ({ result }) => {
  const { name, description, score, pros, cons, tradeOffs, bestFitFor, recommended } = result;

  return (
    <div className={`stack-result ${recommended ? 'recommended' : ''}`}>
      <div className="stack-header">
        <div>
          <div className="stack-name">
            {name}
            {recommended && <span style={{ color: '#27ae60', marginLeft: '10px' }}>🏆 Recommended</span>}
          </div>
          <div style={{ color: '#666', fontSize: '16px', marginTop: '5px' }}>
            {description}
          </div>
        </div>
        <div className={`stack-score ${recommended ? 'recommended' : ''}`}>
          Score: {score}
        </div>
      </div>

      <div className="pros-cons">
        <div className="pros">
          <h4>Pros for Your Project</h4>
          {pros.length > 0 ? (
            <ul>
              {pros.map((pro, index) => (
                <li key={index}>{pro}</li>
              ))}
            </ul>
          ) : (
            <p style={{ color: '#666', fontStyle: 'italic' }}>
              No specific advantages for your constraints
            </p>
          )}
        </div>

        <div className="cons">
          <h4>Cons for Your Project</h4>
          {cons.length > 0 ? (
            <ul>
              {cons.map((con, index) => (
                <li key={index}>{con}</li>
              ))}
            </ul>
          ) : (
            <p style={{ color: '#666', fontStyle: 'italic' }}>
              No significant disadvantages for your constraints
            </p>
          )}
        </div>
      </div>

      {tradeOffs.length > 0 && (
        <div className="trade-offs">
          <h4>Key Trade-offs</h4>
          <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
            {tradeOffs.map((tradeOff, index) => (
              <li key={index} style={{ marginBottom: '8px' }}>
                {tradeOff}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="best-fit">
        <h4>Best Fit For</h4>
        <p>{bestFitFor}</p>
      </div>
    </div>
  );
};

export default ComparisonResult;