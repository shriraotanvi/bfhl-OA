import React from 'react';

const ChevronRight = () => <span style={{ fontSize: '0.8rem', opacity: 0.5 }}>▶️</span>;

const TreeNode = ({ name, children }) => {
    const childKeys = Object.keys(children).sort();
    
    return (
        <div style={{ marginLeft: '1.5rem', borderLeft: '2px solid #edeff5', paddingLeft: '1rem', marginTop: '0.8rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ChevronRight />
                <div style={{ 
                    background: '#f8f9fc', 
                    padding: '0.3rem 0.8rem', 
                    borderRadius: '12px',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    border: '1px solid #edeff5',
                    color: '#2d2d2d'
                }}>
                    {name}
                </div>
            </div>
            
            {childKeys.length > 0 && (
                <div>
                    {childKeys.map(childName => (
                        <TreeNode 
                            key={childName} 
                            name={childName} 
                            children={children[childName]} 
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

const TreeView = ({ hierarchy }) => {
    const { root, tree, has_cycle, depth } = hierarchy;

    return (
        <div className="card" style={{ 
            marginBottom: '1.5rem', 
            padding: '1.5rem', 
            borderRadius: '24px',
            background: '#ffffff',
            border: '2px solid #2d2d2d',
            boxShadow: '4px 4px 0px rgba(0,0,0,0.05)'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: has_cycle ? "#ef4444" : "var(--purple)" }} />
                    <span style={{ fontWeight: '800', fontSize: '1.1rem', color: '#2d2d2d', fontFamily: 'var(--font-display)' }}>
                        Tree starting at <span style={{ color: 'var(--purple)' }}>{root}</span>
                    </span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {has_cycle && <span style={{ background: '#fee2e2', color: '#ef4444', padding: '0.2rem 0.8rem', borderRadius: '8px', fontSize: '0.7rem', fontWeight: '800', border: '1px solid #ef4444' }}>CYCLE DETECTED</span>}
                    {depth !== undefined && <span style={{ background: '#f3f4f6', color: '#666', padding: '0.2rem 0.8rem', borderRadius: '8px', fontSize: '0.7rem', fontWeight: '800', border: '1px solid #d1d5db' }}>DEPTH: {depth}</span>}
                </div>
            </div>

            {has_cycle ? (
                <div style={{ fontSize: '0.85rem', color: '#666', fontStyle: 'italic', padding: '1.2rem', background: '#fef2f2', borderRadius: '16px', border: '2px dashed #f87171' }}>
                    ⚠️ This hierarchy contains a cycle. The linear tree construction was halted at node {root} to prevent infinite loops.
                </div>
            ) : (
                <div style={{ padding: '0.5rem' }}>
                    <div style={{ 
                        display: 'inline-block',
                        background: 'var(--purple)', 
                        color: 'white',
                        padding: '0.5rem 1.5rem', 
                        borderRadius: '16px', 
                        fontSize: '1rem',
                        fontWeight: '800',
                        boxShadow: '0 4px 10px rgba(139, 92, 246, 0.3)',
                        border: '2px solid #2d2d2d'
                    }}>
                        {root}
                    </div>
                    {Object.keys(tree).sort().map(childName => (
                        <TreeNode 
                            key={childName} 
                            name={childName} 
                            children={tree[childName]} 
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default TreeView;
