import React, { useState } from 'react';


const RATES = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.78,
  INR: 83.15
};

export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(0);

  const handleCalculate = () => {
    try {
      
      const evalResult = Function(`"use strict"; return (${input})`)();
      setResult(evalResult || 0);
    } catch (e) {
      setResult("Error");
    }
  };

  
  const containerStyle = {
    maxWidth: '350px',
    margin: '40px auto',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#fff'
  };

  const buttonStyle = {
    padding: '15px',
    fontSize: '18px',
    cursor: 'pointer',
    backgroundColor: '#f8f9fa',
    border: '1px solid #ddd',
    borderRadius: '8px'
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>Calculator + FX</h2>
      
      <input 
        style={{ width: '100%', height: '50px', fontSize: '20px', textAlign: 'right', marginBottom: '10px', padding: '10px', boxSizing: 'border-box', borderRadius: '8px', border: '1px solid #ccc' }}
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="0"
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
        {['7','8','9','/','4','5','6','*','1','2','3','-','0','.','+'].map(char => (
          <button key={char} style={buttonStyle} onClick={() => setInput(prev => prev + char)}>{char}</button>
        ))}
        <button style={{ ...buttonStyle, color: 'red' }} onClick={() => {setInput(""); setResult(0);}}>C</button>
        <button 
          style={{ ...buttonStyle, gridColumn: 'span 4', backgroundColor: '#007bff', color: 'white', fontWeight: 'bold' }} 
          onClick={handleCalculate}
        >
          Calculate & Convert
        </button>
      </div>

      <div style={{ marginTop: '20px', borderTop: '2px solid #eee', paddingTop: '15px' }}>
        <p style={{ fontSize: '18px' }}><strong>Result:</strong> {result} USD</p>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #ddd' }}>
              <th>Currency</th>
              <th style={{ textAlign: 'right' }}>Converted</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(RATES).map(([code, rate]) => (
              <tr key={code}>
                <td style={{ padding: '8px 0' }}>{code}</td>
                <td style={{ textAlign: 'right' }}>{(result * rate).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}