import React, { useState } from 'react';
import InputForm from './components/InputForm';
import SummaryCard from './components/SummaryCard';
import ResultDisplay from './components/ResultDisplay';
import { processEdges } from './services/api';

const FlowBox = ({ number, title, inputInfo, outputInfo, color, onClick, status }) => (
  <div className="step-box" style={{ borderLeft: `12px solid ${color}` }} onClick={onClick}>
    <div className="step-number">{number}</div>
    <div className="step-title" style={{ color: color }}>{title}</div>
    <div className="step-info">
      <strong>INPUT:</strong> {inputInfo}<br />
      <strong>OUTPUT:</strong> {outputInfo}
    </div>
    {status && (
      <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', fontWeight: '800', color: color }}>
        {status}
      </div>
    )}
  </div>
);

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', textTransform: 'uppercase' }}>{title}</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '2rem', cursor: 'pointer' }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
};

function App() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [activeModal, setActiveModal] = useState(null);

  const handleSubmit = async (edges) => {
    setActiveModal(null);
    setLoading(true);
    setResults(null);
    setError(null);

    try {
      const data = await processEdges(edges);
      setResults(data);
      setTimeout(() => setActiveModal('validation'), 500);
    } catch (err) {
      setError('System malfunction. Please retry.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flow-container">
      <div className="main-title-box">
        <h1>BFHL</h1>
        <p style={{ fontWeight: '600', color: '#666' }}>HIERARCHY PROCESSING SYSTEM</p>
      </div>

      <FlowBox 
        number="1"
        title="Input Edge Data"
        inputInfo="Edge list (A->B, B->C)"
        outputInfo="Parsed edge array"
        color="var(--purple)"
        onClick={() => setActiveModal('input')}
        status={results ? "✓ DATA RECEIVED" : "CLICK TO INPUT DATA"}
      />

      <div className="arrow-down"></div>

      <FlowBox 
        number="2"
        title="Validation & Filtering"
        inputInfo="Raw edge data"
        outputInfo="Valid edges, invalid entries, duplicates"
        color="var(--teal)"
        onClick={() => results && setActiveModal('validation')}
        status={results ? `${results["invalid entries"].length} INVALID REJECTED` : "AWAITING STEP 1"}
      />

      <div className="arrow-down"></div>

      <FlowBox 
        number="3"
        title="Tree Construction & Cycle Detection"
        inputInfo="Valid edges"
        outputInfo="Hierarchies, cycles, depth"
        color="var(--green)"
        onClick={() => results && setActiveModal('hierarchy')}
        status={results ? `${results.summary["total trees"]} TREES CONSTRUCTED` : "AWAITING STEP 2"}
      />

      {/* MODALS */}
      <Modal 
        isOpen={activeModal === 'input'} 
        onClose={() => setActiveModal(null)} 
        title="Input Data Source"
      >
        <InputForm onSubmit={handleSubmit} isLoading={loading} />
      </Modal>

      <Modal 
        isOpen={activeModal === 'validation'} 
        onClose={() => setActiveModal(null)} 
        title="Input Validation Report"
      >
        {results && <ResultDisplay results={results} mode="validation" onNext={() => setActiveModal('hierarchy')} />}
      </Modal>

      <Modal 
        isOpen={activeModal === 'hierarchy'} 
        onClose={() => setActiveModal(null)} 
        title="Analysis Results"
      >
        {results && <ResultDisplay results={results} mode="hierarchy" />}
      </Modal>

      {error && (
        <div style={{ background: '#FFE8ED', border: '3px solid #2d2d2d', padding: '1rem', borderRadius: '12px', fontWeight: '800' }}>
          ⚠️ {error}
        </div>
      )}

      <footer style={{ marginTop: '4rem', textAlign: 'center', opacity: 0.5, fontWeight: '700' }}>
        BFHL HIERARCHY ANALYZER v2.2
      </footer>
    </div>
  );
}

export default App;
