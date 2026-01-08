import React from 'react';

/**
 * Component for displaying the final recommendation
 * Explains why the top-scoring stack is recommended
 */
const Recommendation = ({ results, constraints, recommendationText }) => {
  if (!results || results.length === 0) {
    return null;
  }

  const winner = results[0];
  const runnerUp = results[1];

  return (
    <div className="recommendation-section">
      <h3>🎯 Our Recommendation</h3>
      
      <div style={{ fontSize: '18px', lineHeight: '1.6', marginBottom: '20px' }}>
        {recommendationText}
      </div>

      {/* Show constraint summary that led to this recommendation */}
      <div style={{ 
        background: 'rgba(255,255,255,0.7)', 
        padding: '15px', 
        borderRadius: '6px',
        marginBottom: '20px'
      }}>
        <h4 style={{ marginBottom: '10px', color: '#2c3e50' }}>Based on Your Requirements:</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
          {Object.entries(constraints).map(([key, value]) => (
            <div key={key} style={{ fontSize: '14px' }}>
              <strong>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:</strong> {value}
            </div>
          ))}
        </div>
      </div>

      {/* Quick comparison if scores are close */}
      {runnerUp && Math.abs(winner.score - runnerUp.score) < 1.5 && (
        <div style={{ 
          background: 'rgba(255,255,255,0.7)', 
          padding: '15px', 
          borderRadius: '6px',
          border: '1px solid #f39c12'
        }}>
          <h4 style={{ color: '#e67e22', marginBottom: '10px' }}>⚖️ Close Decision</h4>
          <p style={{ margin: 0, fontSize: '14px' }}>
            The scores are close ({winner.name}: {winner.score} vs {runnerUp.name}: {runnerUp.score}). 
            Consider your team's existing expertise and long-term project goals when making the final decision.
          </p>
        </div>
      )}
    </div>
  );
};

export default Recommendation;