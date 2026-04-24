import React from 'react';

const StatBox = ({ label, value, color }) => (
    <div style={{ 
        padding: '1.5rem',
        border: `3px solid #2d2d2d`,
        borderRadius: '16px',
        textAlign: 'center',
        flex: 1,
        background: 'white',
        boxShadow: `6px 6px 0px ${color}`
    }}>
        <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#2d2d2d' }}>{value}</div>
        <div style={{ fontSize: '0.7rem', fontWeight: '800', color: '#666', marginTop: '0.4rem', textTransform: 'uppercase' }}>{label}</div>
    </div>
);

const SummaryCard = ({ summary }) => {
    // Accessing keys with spaces from summary object
    return (
        <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1rem' }}>
            <StatBox label="Total Trees" value={summary["total trees"]} color="var(--purple)" />
            <StatBox label="Total Cycles" value={summary["total cycles"]} color="#ef4444" />
            <StatBox label="Largest Tree Root" value={summary["largest_tree_root"] || '—'} color="var(--teal)" />
        </div>
    );
};

export default SummaryCard;
