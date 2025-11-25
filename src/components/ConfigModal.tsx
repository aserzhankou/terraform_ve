import React, { useState } from 'react';
import type { ResourceBlock, FieldSchema } from '../types';
import { resourceSchemas } from '../data/resourceSchemas';

interface ConfigModalProps {
    block: ResourceBlock | null;
    onSave: (config: Record<string, any>, instanceNames?: string[]) => void;
    onCancel: () => void;
}

const ConfigModal: React.FC<ConfigModalProps> = ({ block, onSave, onCancel }) => {
    const [config, setConfig] = useState<Record<string, any>>(block?.config || {});
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Initialize multi-instance state from block data
    const hasInstanceNames = block?.instanceNames && block.instanceNames.length > 1;
    const [multiInstance, setMultiInstance] = useState(hasInstanceNames || false);
    const [instanceCount, setInstanceCount] = useState(block?.instanceNames?.length || 3);
    const [instanceNames, setInstanceNames] = useState<string[]>(
        block?.instanceNames || ['instance-1', 'instance-2', 'instance-3']
    );

    if (!block) return null;

    const schema = resourceSchemas.find(s => s.type === block.type);
    if (!schema) return null;

    const handleFieldChange = (fieldName: string, value: any) => {
        setConfig(prev => ({ ...prev, [fieldName]: value }));
        // Clear error when field is modified
        if (errors[fieldName]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[fieldName];
                return newErrors;
            });
        }
    };

    const handleMapChange = (fieldName: string, key: string, value: string) => {
        setConfig(prev => ({
            ...prev,
            [fieldName]: {
                ...(prev[fieldName] || {}),
                [key]: value
            }
        }));
    };

    const handleListChange = (fieldName: string, index: number, value: string) => {
        setConfig(prev => {
            const list = [...(prev[fieldName] || [])];
            list[index] = value;
            return { ...prev, [fieldName]: list };
        });
    };

    const addListItem = (fieldName: string) => {
        setConfig(prev => ({
            ...prev,
            [fieldName]: [...(prev[fieldName] || []), '']
        }));
    };

    const removeListItem = (fieldName: string, index: number) => {
        setConfig(prev => {
            const list = [...(prev[fieldName] || [])];
            list.splice(index, 1);
            return { ...prev, [fieldName]: list };
        });
    };

    const addMapEntry = (fieldName: string) => {
        const key = prompt('Enter key name:');
        if (key) {
            handleMapChange(fieldName, key, '');
        }
    };

    const removeMapEntry = (fieldName: string, key: string) => {
        setConfig(prev => {
            const newMap = { ...(prev[fieldName] || {}) };
            delete newMap[key];
            return { ...prev, [fieldName]: newMap };
        });
    };

    const validate = (): boolean => {
        const newErrors: Record<string, string> = {};

        schema.fields.forEach(field => {
            if (field.required && !config[field.name]) {
                newErrors[field.name] = `${field.label} is required`;
            }
        });

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = () => {
        if (validate()) {
            onSave(config, multiInstance && instanceNames.length > 1 ? instanceNames : undefined);
        }
    };

    const handleMultiInstanceToggle = (checked: boolean) => {
        setMultiInstance(checked);
        if (checked && instanceNames.length === 0) {
            generateInstanceNames(instanceCount);
        }
    };

    const handleInstanceCountChange = (count: number) => {
        const newCount = Math.max(1, Math.min(10, count));
        setInstanceCount(newCount);
        generateInstanceNames(newCount);
    };

    const generateInstanceNames = (count: number) => {
        const baseName = block?.label.toLowerCase().replace(/\s+/g, '-') || 'instance';
        const names = Array.from({ length: count }, (_, i) => `${baseName}-${i + 1}`);
        setInstanceNames(names);
    };

    const handleInstanceNameChange = (index: number, name: string) => {
        const newNames = [...instanceNames];
        newNames[index] = name;
        setInstanceNames(newNames);
    };

    const renderField = (field: FieldSchema) => {
        const value = config[field.name];

        switch (field.type) {
            case 'string':
                return (
                    <input
                        type="text"
                        className="input"
                        value={value || ''}
                        onChange={(e) => handleFieldChange(field.name, e.target.value)}
                        placeholder={field.placeholder}
                    />
                );

            case 'number':
                return (
                    <input
                        type="number"
                        className="input"
                        value={value || ''}
                        onChange={(e) => handleFieldChange(field.name, parseFloat(e.target.value) || 0)}
                        placeholder={field.placeholder}
                    />
                );

            case 'boolean':
                return (
                    <label className="flex items-center gap-sm cursor-pointer">
                        <input
                            type="checkbox"
                            checked={value || false}
                            onChange={(e) => handleFieldChange(field.name, e.target.checked)}
                            style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                        />
                        <span className="text-sm text-secondary">
                            {field.description || 'Enable this option'}
                        </span>
                    </label>
                );

            case 'select':
                return (
                    <select
                        className="input"
                        value={value || field.default || ''}
                        onChange={(e) => handleFieldChange(field.name, e.target.value)}
                    >
                        <option value="">Select {field.label}</option>
                        {field.options?.map(option => (
                            <option key={option} value={option}>{option}</option>
                        ))}
                    </select>
                );

            case 'list':
                const list = value || [];
                return (
                    <div className="flex flex-col gap-sm">
                        {list.map((item: string, index: number) => (
                            <div key={index} className="flex gap-sm">
                                <input
                                    type="text"
                                    className="input"
                                    value={item}
                                    onChange={(e) => handleListChange(field.name, index, e.target.value)}
                                    placeholder={`Item ${index + 1}`}
                                />
                                <button
                                    type="button"
                                    className="btn btn-ghost btn-sm"
                                    onClick={() => removeListItem(field.name, index)}
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                        <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => addListItem(field.name)}
                        >
                            + Add Item
                        </button>
                    </div>
                );

            case 'map':
                const map = value || {};
                return (
                    <div className="flex flex-col gap-sm">
                        {Object.entries(map).map(([key, val]) => (
                            <div key={key} className="flex gap-sm items-center">
                                <div className="badge badge-primary">{key}</div>
                                <input
                                    type="text"
                                    className="input"
                                    value={val as string}
                                    onChange={(e) => handleMapChange(field.name, key, e.target.value)}
                                    placeholder="Value"
                                />
                                <button
                                    type="button"
                                    className="btn btn-ghost btn-sm"
                                    onClick={() => removeMapEntry(field.name, key)}
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                        <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => addMapEntry(field.name)}
                        >
                            + Add Entry
                        </button>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                {/* Header */}
                <div style={{
                    padding: 'var(--spacing-lg)',
                    borderBottom: '1px solid var(--color-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }}>
                    <div>
                        <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                            {schema.icon.startsWith('/') ? (
                                <img src={schema.icon} alt={schema.label} style={{ width: '28px', height: '28px' }} />
                            ) : (
                                <span style={{ fontSize: '1.5rem' }}>{schema.icon}</span>
                            )}
                            Configure {schema.label}
                        </h2>
                        <p style={{
                            margin: 'var(--spacing-xs) 0 0 0',
                            fontSize: '0.875rem',
                            color: 'var(--color-text-secondary)'
                        }}>
                            {schema.description}
                        </p>
                    </div>
                    <button className="btn btn-ghost" onClick={onCancel}>✕</button>
                </div>

                {/* Body */}
                <div style={{
                    padding: 'var(--spacing-lg)',
                    overflowY: 'auto',
                    flex: 1
                }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
                        {/* Multi-Instance Section */}
                        <div style={{
                            padding: 'var(--spacing-md)',
                            background: 'var(--color-surface)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--color-border)',
                        }}>
                            <label className="flex items-center gap-sm cursor-pointer" style={{ marginBottom: multiInstance ? 'var(--spacing-md)' : 0 }}>
                                <input
                                    type="checkbox"
                                    checked={multiInstance}
                                    onChange={(e) => handleMultiInstanceToggle(e.target.checked)}
                                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                                />
                                <span style={{ fontWeight: 500 }}>Create multiple instances</span>
                            </label>

                            {multiInstance && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)', marginTop: 'var(--spacing-sm)' }}>
                                    <div>
                                        <label className="label">Number of instances</label>
                                        <input
                                            type="number"
                                            className="input"
                                            value={instanceCount}
                                            onChange={(e) => handleInstanceCountChange(parseInt(e.target.value) || 1)}
                                            min="1"
                                            max="10"
                                        />
                                        <p style={{
                                            fontSize: '0.7rem',
                                            color: 'var(--color-text-tertiary)',
                                            margin: 'var(--spacing-xs) 0 0 0',
                                        }}>
                                            Maximum: 10 instances
                                        </p>
                                    </div>

                                    <div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-xs)' }}>
                                            <label className="label" style={{ marginBottom: 0 }}>Instance names</label>
                                            <button
                                                type="button"
                                                className="btn btn-ghost btn-sm"
                                                onClick={() => generateInstanceNames(instanceCount)}
                                                style={{ fontSize: '0.75rem' }}
                                            >
                                                🔄 Auto-generate
                                            </button>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)' }}>
                                            {instanceNames.map((name, index) => (
                                                <input
                                                    key={index}
                                                    type="text"
                                                    className="input"
                                                    value={name}
                                                    onChange={(e) => handleInstanceNameChange(index, e.target.value)}
                                                    placeholder={`Instance ${index + 1} name`}
                                                    style={{ fontSize: '0.875rem' }}
                                                />
                                            ))}
                                        </div>
                                        <p style={{
                                            fontSize: '0.7rem',
                                            color: 'var(--color-text-tertiary)',
                                            margin: 'var(--spacing-xs) 0 0 0',
                                        }}>
                                            Uses Terraform for_each for stable resource addresses
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {schema.fields.map(field => (
                            <div key={field.name}>
                                <label className={`label ${field.required ? 'label-required' : ''}`}>
                                    {field.label}
                                    {!field.required && (
                                        <span style={{
                                            marginLeft: 'var(--spacing-xs)',
                                            fontSize: '0.75rem',
                                            color: 'var(--color-text-tertiary)',
                                            fontWeight: 'normal'
                                        }}>
                                            (optional)
                                        </span>
                                    )}
                                </label>
                                {field.description && field.type !== 'boolean' && (
                                    <p style={{
                                        fontSize: '0.75rem',
                                        color: 'var(--color-text-tertiary)',
                                        margin: '0 0 var(--spacing-xs) 0'
                                    }}>
                                        {field.description}
                                    </p>
                                )}
                                {renderField(field)}
                                {errors[field.name] && (
                                    <p style={{
                                        fontSize: '0.75rem',
                                        color: 'var(--color-error)',
                                        margin: 'var(--spacing-xs) 0 0 0'
                                    }}>
                                        {errors[field.name]}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div style={{
                    padding: 'var(--spacing-lg)',
                    borderTop: '1px solid var(--color-border)',
                    display: 'flex',
                    gap: 'var(--spacing-md)',
                    justifyContent: 'flex-end'
                }}>
                    <button className="btn btn-secondary" onClick={onCancel}>
                        Cancel
                    </button>
                    <button className="btn btn-primary" onClick={handleSave}>
                        Save Configuration
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfigModal;
