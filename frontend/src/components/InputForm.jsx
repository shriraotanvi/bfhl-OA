import React, { useState } from 'react';

const InputForm = ({ onSubmit, isLoading }) => {
    const [inputValue, setInputValue] = useState('');
    const [hint, setHint] = useState('');

    const normalizeInput = (text) => {
        let normalized = text.replace(/[→\u2192]/g, '->');
        return normalized;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setHint('');

        const rawValue = inputValue.trim();
        if (!rawValue) {
            setHint('Input stream cannot be empty.');
            return;
        }

        const normalizedValue = normalizeInput(rawValue);
        
        let edges = [];
        try {
            if (normalizedValue.startsWith('[')) {
                edges = JSON.parse(normalizedValue);
            } else {
                edges = normalizedValue.split(/,|\n/).map(s => {
                    return s.trim().replace(/\s*->\s*/g, '->');
                }).filter(s => s);
            }
            onSubmit(edges);
        } catch (err) {
            setHint('Format Error. Use "A->B, B->C" syntax.');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.5rem' }}>
                <textarea
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder='Example: A->B, B->C, C->D'
                    rows={8}
                    style={{ 
                        width: '100%', 
                        border: '3px solid #2d2d2d', 
                        borderRadius: '16px', 
                        padding: '1.5rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '1rem',
                        outline: 'none'
                    }}
                />
                <p style={{ marginTop: '0.8rem', fontSize: '0.8rem', fontWeight: '700', color: '#666' }}>
                    ✎ ENTER EDGE LIST FOR ANALYSIS
                </p>
            </div>

            {hint && (
                <div style={{ 
                    color: '#ef4444', 
                    fontSize: '0.85rem', 
                    fontWeight: '800',
                    marginBottom: '1.5rem',
                    padding: '1rem',
                    background: '#fef2f2',
                    border: '2px solid #ef4444',
                    borderRadius: '12px'
                }}>
                    {hint}
                </div>
            )}

            <button 
                type="submit" 
                className="btn-sketch" 
                disabled={isLoading}
                style={{ width: '100%', fontSize: '1.1rem' }}
            >
                {isLoading ? 'ANALYZING...' : 'Process Data'}
            </button>
        </form>
    );
};

export default InputForm;
