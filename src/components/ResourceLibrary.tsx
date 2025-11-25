import React, { useState } from 'react';
import { resourceSchemas } from '../data/resourceSchemas';

interface ResourceLibraryProps {
    onDragStart: (type: string) => void;
    onDragEnd: () => void;
}

const ResourceLibrary: React.FC<ResourceLibraryProps> = ({ onDragStart, onDragEnd }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');

    const categories = [
        { id: 'all', label: 'All Resources', icon: '📦' },
        { id: 'compute', label: 'Compute', icon: '🖥️' },
        { id: 'storage', label: 'Storage', icon: '💾' },
        { id: 'network', label: 'Network', icon: '🌐' },
        { id: 'database', label: 'Database', icon: '🗄️' },
        { id: 'serverless', label: 'Serverless', icon: '⚡' },
        { id: 'security', label: 'Security', icon: '🛡️' }
    ];

    const filteredResources = resourceSchemas.filter(resource => {
        const matchesSearch = resource.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
            resource.type.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const handleDragStart = (e: React.DragEvent, resourceType: string) => {
        e.dataTransfer.effectAllowed = 'copy';
        e.dataTransfer.setData('resourceType', resourceType);
        onDragStart(resourceType);
    };

    return (
        <div
            className="glass"
            style={{
                width: '320px',
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                borderRight: '1px solid var(--color-border)',
                overflow: 'hidden'
            }}
        >
            {/* Header */}
            <div style={{
                padding: 'var(--spacing-lg)',
                borderBottom: '1px solid var(--color-border)'
            }}>
                <h2 style={{
                    margin: 0,
                    marginBottom: 'var(--spacing-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-sm)'
                }}>
                    <span style={{ fontSize: '1.5rem' }}>🧰</span>
                    Resources
                </h2>
                <p style={{
                    margin: 0,
                    fontSize: '0.875rem',
                    color: 'var(--color-text-secondary)'
                }}>
                    Drag resources to the canvas
                </p>
            </div>

            {/* Search */}
            <div style={{ padding: 'var(--spacing-lg)', paddingBottom: 'var(--spacing-md)' }}>
                <input
                    type="text"
                    className="input"
                    placeholder="Search resources..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ fontSize: '0.875rem' }}
                />
            </div>

            {/* Category Filters */}
            <div style={{
                padding: '0 var(--spacing-lg) var(--spacing-md)',
                display: 'flex',
                flexWrap: 'wrap',
                gap: 'var(--spacing-xs)'
            }}>
                {categories.map(category => (
                    <button
                        key={category.id}
                        className={`btn btn-sm ${selectedCategory === category.id ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => setSelectedCategory(category.id)}
                        style={{ fontSize: '0.75rem' }}
                    >
                        <span>{category.icon}</span>
                        {category.label}
                    </button>
                ))}
            </div>

            {/* Resource List */}
            <div
                style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: 'var(--spacing-md) var(--spacing-lg)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--spacing-sm)'
                }}
            >
                {filteredResources.length === 0 ? (
                    <div style={{
                        textAlign: 'center',
                        padding: 'var(--spacing-xl)',
                        color: 'var(--color-text-tertiary)'
                    }}>
                        <p style={{ fontSize: '2rem', margin: '0 0 var(--spacing-sm) 0' }}>🔍</p>
                        <p style={{ fontSize: '0.875rem', margin: 0 }}>No resources found</p>
                    </div>
                ) : (
                    filteredResources.map(resource => (
                        <div
                            key={resource.type}
                            draggable
                            onDragStart={(e) => handleDragStart(e, resource.type)}
                            onDragEnd={onDragEnd}
                            className="card cursor-grab select-none"
                            style={{
                                padding: 'var(--spacing-md)',
                                borderLeft: `3px solid ${resource.color}`,
                                transition: 'all var(--transition-fast)'
                            }}
                        >
                            <div style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: 'var(--spacing-sm)'
                            }}>
                                <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>
                                    {resource.icon.startsWith('/') ? (
                                        <img src={resource.icon} alt={resource.label} style={{ width: '24px', height: '24px' }} />
                                    ) : (
                                        resource.icon
                                    )}
                                </span>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <h4 style={{
                                        margin: 0,
                                        fontSize: '0.875rem',
                                        fontWeight: 600,
                                        marginBottom: 'var(--spacing-xs)'
                                    }}>
                                        {resource.label}
                                    </h4>
                                    <p style={{
                                        margin: 0,
                                        fontSize: '0.75rem',
                                        color: 'var(--color-text-tertiary)',
                                        lineHeight: 1.4
                                    }}>
                                        {resource.description}
                                    </p>
                                    <div style={{ marginTop: 'var(--spacing-xs)' }}>
                                        <span className="badge badge-primary" style={{ fontSize: '0.65rem' }}>
                                            {resource.type}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Footer Info */}
            <div style={{
                padding: 'var(--spacing-md) var(--spacing-lg)',
                borderTop: '1px solid var(--color-border)',
                fontSize: '0.75rem',
                color: 'var(--color-text-tertiary)',
                textAlign: 'center'
            }}>
                {filteredResources.length} resource{filteredResources.length !== 1 ? 's' : ''} available
            </div>
        </div>
    );
};

export default ResourceLibrary;
