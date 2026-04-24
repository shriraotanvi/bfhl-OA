import React from 'react';
import TreeView from './TreeView';
import SummaryCard from './SummaryCard';

const CapsuleGroup = ({ title, items, reasons, color, isInvalid = false }) => {
    if (!items || items.length === 0) return null;

    return (
        <div style={{ marginBottom: '2rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: '800', marginBottom: '0.8rem', textTransform: 'uppercase', color: '#666' }}>
                {title}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {items.map((item, idx) => (
                    <div key={idx} style={{ 
                        background: 'white', 
                        border: `2px solid #2d2d2d`,
                        padding: '0.8rem 1rem',
                        borderRadius: '12px',
                        fontSize: '0.9rem',
                        fontWeight: '700',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        boxShadow: '4px 4px 0px rgba(0,0,0,0.05)'
                    }}>
                        <span style={{ fontFamily: 'var(--font-mono)' }}>
                            {item}
                        </span>
                        {isInvalid && (
                            <span style={{ fontSize: '0.75rem', color: '#ef4444', fontWeight: '800' }}>
                                {reasons && reasons[idx] ? reasons[idx] : "REJECTED"}
                            </span>
                        )}
                        {!isInvalid && (
                            <span style={{ fontSize: '0.75rem', color: '#f59e0b', fontWeight: '800' }}>
                                DUPLICATE
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

const ResultDisplay = ({ results, mode, onNext }) => {
    // Accessing keys with spaces exactly as returned from backend
    const { hierarchies, summary, college_roll_number, email_id } = results;
    const userId = results["user id"];
    const invalidEntries = results["invalid entries"];
    const invalidEntriesReasons = results["invalid_entries_reasons"];
    const duplicateEdges = results["duplicate_edges"];

    if (mode === 'validation') {
        return (
            <div>
                <div style={{ background: '#f8f9fc', padding: '1.2rem', borderRadius: '16px', border: '2px solid #2d2d2d', marginBottom: '2rem', fontSize: '0.85rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                        <span><strong>SYSTEM ID:</strong> {userId}</span>
                        <span><strong>ROLL:</strong> {college_roll_number}</span>
                    </div>
                    <div style={{ marginBottom: '0.6rem' }}><strong>INSTITUTIONAL EMAIL:</strong> {email_id}</div>
                </div>

                <p style={{ marginBottom: '1.5rem', fontWeight: '600', color: '#2d2d2d' }}>
                    The following inputs were processed according to the BFHL specification.
                </p>
                <CapsuleGroup title="Invalid Entries" items={invalidEntries} reasons={invalidEntriesReasons} isInvalid={true} />
                <CapsuleGroup title="Duplicate Edges" items={duplicateEdges} />
                
                {invalidEntries.length === 0 && duplicateEdges.length === 0 && (
                    <div style={{ padding: '2rem', textAlign: 'center', background: '#f0fdf4', border: '2px dashed #22c55e', borderRadius: '16px', color: '#166534', fontWeight: '700' }}>
                        ✓ ALL INPUT DATA IS VALID AND UNIQUE
                    </div>
                )}

                <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                    <button className="btn-sketch" onClick={onNext} style={{ background: 'var(--green)', width: 'auto', padding: '0.8rem 3rem' }}>
                        PROCEED TO HIERARCHY →
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div>
            <SummaryCard summary={summary} />
            <div style={{ marginTop: '2rem' }}>
                {hierarchies.length > 0 ? (
                    <div>
                        {hierarchies.map((h, idx) => (
                            <TreeView key={idx} hierarchy={h} />
                        ))}
                    </div>
                ) : (
                    <div style={{ 
                        padding: '2rem', 
                        background: '#f8f9fc', 
                        borderRadius: '16px', 
                        textAlign: 'center',
                        border: '2px dashed #2d2d2d',
                        color: '#666',
                        fontWeight: '700'
                    }}>
                        No hierarchies were synthesizable from the given data.
                    </div>
                )}
            </div>
            
            <div style={{ marginTop: '2rem', borderTop: '2px solid #2d2d2d', paddingTop: '1.5rem' }}>
                <p style={{ fontSize: '0.75rem', fontWeight: '800', marginBottom: '0.8rem', color: '#666' }}>RAW JSON TRACE (BFHL SPEC)</p>
                <pre style={{ 
                    background: '#f8f9fc', 
                    padding: '1rem', 
                    borderRadius: '12px', 
                    fontSize: '0.7rem', 
                    overflowX: 'auto', 
                    border: '1px solid #2d2d2d' 
                }}>
                    {JSON.stringify(results, null, 2)}
                </pre>
            </div>
        </div>
    );
};

export default ResultDisplay;
