import React from 'react';
import type { ResourceBlock as ResourceBlockType } from '../types';
import ResourceBlock from './ResourceBlock';

interface CanvasProps {
    blocks: ResourceBlockType[];
    onDrop: (e: React.DragEvent) => void;
    onDragOver: (e: React.DragEvent) => void;
    onEditBlock: (block: ResourceBlockType) => void;
    onDeleteBlock: (id: string) => void;
    isDragging: boolean;
}

const Canvas: React.FC<CanvasProps> = ({
    blocks,
    onDrop,
    onDragOver,
    onEditBlock,
    onDeleteBlock,
    isDragging
}) => {
    return (
        <div
            className={`drop-zone ${isDragging ? 'active' : ''}`}
            onDrop={onDrop}
            onDragOver={onDragOver}
            style={{
                flex: 1,
                padding: 'var(--spacing-xl)',
                background: 'var(--color-bg-secondary)',
                minHeight: '100vh',
                position: 'relative',
                overflow: 'auto'
            }}
        >
            {/* Header */}
            <div style={{ marginBottom: 'var(--spacing-xl)' }}>
                <h2 style={{
                    margin: 0,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-sm)'
                }}>
                    <span style={{ fontSize: '1.5rem' }}>🎨</span>
                    Canvas
                </h2>
                <p style={{
                    margin: 'var(--spacing-xs) 0 0 0',
                    fontSize: '0.875rem',
                    color: 'var(--color-text-secondary)'
                }}>
                    Drag resources here to build your infrastructure
                </p>
            </div>

            {/* Empty State */}
            {blocks.length === 0 && (
                <div
                    className="glass"
                    style={{
                        padding: 'var(--spacing-2xl)',
                        textAlign: 'center',
                        borderRadius: 'var(--radius-xl)',
                        maxWidth: '500px',
                        margin: '0 auto',
                        marginTop: '10vh'
                    }}
                >
                    <div style={{ fontSize: '4rem', marginBottom: 'var(--spacing-lg)' }}>
                        📦
                    </div>
                    <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>
                        No Resources Yet
                    </h3>
                    <p style={{
                        color: 'var(--color-text-secondary)',
                        fontSize: '0.875rem',
                        margin: 0
                    }}>
                        Drag resources from the left sidebar to get started building your Terraform configuration
                    </p>
                </div>
            )}

            {/* Resource Blocks Grid */}
            {blocks.length > 0 && (
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                        gap: 'var(--spacing-lg)',
                        alignItems: 'start'
                    }}
                >
                    {blocks.map(block => (
                        <ResourceBlock
                            key={block.id}
                            block={block}
                            onEdit={onEditBlock}
                            onDelete={onDeleteBlock}
                        />
                    ))}
                </div>
            )}

            {/* Drop Indicator */}
            {isDragging && (
                <div
                    style={{
                        position: 'fixed',
                        bottom: 'var(--spacing-xl)',
                        right: 'var(--spacing-xl)',
                        padding: 'var(--spacing-md) var(--spacing-lg)',
                        background: 'var(--color-primary)',
                        color: 'white',
                        borderRadius: 'var(--radius-lg)',
                        boxShadow: 'var(--shadow-xl)',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-sm)',
                        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                        zIndex: 100
                    }}
                >
                    <span>📍</span>
                    Drop here to add resource
                </div>
            )}
        </div>
    );
};

export default Canvas;
