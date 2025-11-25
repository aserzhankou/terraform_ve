import React from 'react';
import type { ResourceBlock as ResourceBlockType } from '../types';

interface ResourceBlockProps {
    block: ResourceBlockType;
    onEdit: (block: ResourceBlockType) => void;
    onDelete: (id: string) => void;
}

const ResourceBlock: React.FC<ResourceBlockProps> = ({ block, onEdit, onDelete }) => {
    return (
        <div
            className="card animate-slide-up"
            style={{
                position: 'relative',
                cursor: 'pointer',
                borderLeft: `4px solid ${block.color}`,
                minWidth: '200px',
                transition: 'all var(--transition-base)'
            }}
            onClick={() => onEdit(block)}
        >
            {/* Header */}
            <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                marginBottom: 'var(--spacing-sm)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', flex: 1 }}>
                    {block.icon.startsWith('/') ? (
                        <img src={block.icon} alt={block.label} style={{ width: '24px', height: '24px' }} />
                    ) : (
                        <span style={{ fontSize: '1.5rem' }}>{block.icon}</span>
                    )}
                    <div style={{ flex: 1, minWidth: 0 }}>
                        <h4 style={{
                            margin: 0,
                            fontSize: '0.875rem',
                            fontWeight: 600,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                        }}>
                            {block.name}
                        </h4>
                        <p style={{
                            margin: 0,
                            fontSize: '0.75rem',
                            color: 'var(--color-text-tertiary)',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                        }}>
                            {block.type}
                        </p>
                    </div>
                </div>

                <button
                    className="btn btn-ghost btn-sm"
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(block.id);
                    }}
                    style={{ padding: 'var(--spacing-xs)' }}
                >
                    ✕
                </button>
            </div>

            {/* Status Badge */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                {block.configured ? (
                    <span className="badge badge-success">
                        ✓ Configured
                    </span>
                ) : (
                    <span className="badge badge-warning">
                        ⚠ Not Configured
                    </span>
                )}
                <span className="badge badge-primary" style={{ fontSize: '0.65rem' }}>
                    {block.category}
                </span>
            </div>

            {/* Hover Effect */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `linear-gradient(135deg, ${block.color}22 0%, transparent 100%)`,
                    opacity: 0,
                    transition: 'opacity var(--transition-base)',
                    pointerEvents: 'none',
                    borderRadius: 'var(--radius-lg)'
                }}
                className="hover-gradient"
            />

            <style>{`
        .card:hover .hover-gradient {
          opacity: 1;
        }
      `}</style>
        </div>
    );
};

export default ResourceBlock;
