import React, { useState } from 'react';
import { generateTerraformCode, downloadTerraformFile } from '../utils/terraformGenerator';
import type { ResourceBlock, ProviderConfig } from '../types';

interface ExportButtonProps {
    blocks: ResourceBlock[];
    providerConfig: ProviderConfig | null;
}

const ExportButton: React.FC<ExportButtonProps> = ({ blocks, providerConfig }) => {
    const [showPreview, setShowPreview] = useState(false);
    const [generatedCode, setGeneratedCode] = useState('');


    const handlePreview = () => {
        const code = generateTerraformCode(blocks, providerConfig);
        setGeneratedCode(code);
        setShowPreview(true);
    };

    const handleDownload = () => {
        downloadTerraformFile(generatedCode);
    };

    const handleCopy = async () => {
        await navigator.clipboard.writeText(generatedCode);
        alert('Copied to clipboard!');
    };

    return (
        <>
            <button
                className="btn btn-accent btn-lg"
                onClick={handlePreview}
                disabled={blocks.length === 0}
                style={{
                    boxShadow: blocks.length > 0 ? '0 0 30px var(--color-accent)' : 'none'
                }}
            >
                <span style={{ fontSize: '1.2rem' }}>⬇️</span>
                Export Terraform
            </button>

            {showPreview && (
                <div className="modal-overlay" onClick={() => setShowPreview(false)} style={{ padding: 0 }}>
                    <div
                        className="modal-content"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            maxWidth: '800px',
                            width: '90vw',
                            maxHeight: '80vh',
                            margin: 'auto',
                        }}
                    >
                        {/* Header */}
                        <div style={{
                            padding: 'var(--spacing-lg)',
                            borderBottom: '1px solid var(--color-border)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }}>
                            <div>
                                <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                                    <span style={{ fontSize: '1.5rem' }}>📄</span>
                                    Terraform Configuration
                                </h2>
                                <p style={{
                                    margin: 'var(--spacing-xs) 0 0 0',
                                    fontSize: '0.875rem',
                                    color: 'var(--color-text-secondary)',
                                }}>
                                    Generated from {blocks.length} resource{blocks.length !== 1 ? 's' : ''}
                                </p>
                            </div>
                            <button className="btn btn-ghost" onClick={() => setShowPreview(false)}>✕</button>
                        </div>

                        {/* Code Preview */}
                        <div style={{
                            padding: 'var(--spacing-lg)',
                            overflowY: 'auto',
                            flex: 1,
                            background: 'var(--color-bg-primary)',
                        }}>
                            <pre style={{
                                margin: 0,
                                padding: 'var(--spacing-lg)',
                                background: 'var(--color-bg-tertiary)',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--color-border)',
                                fontSize: '0.875rem',
                                lineHeight: 1.6,
                                overflow: 'auto',
                                fontFamily: 'Monaco, Consolas, "Courier New", monospace',
                            }}>
                                <code style={{ color: 'var(--color-text-primary)' }}>
                                    {generatedCode}
                                </code>
                            </pre>
                        </div>

                        {/* Footer */}
                        <div style={{
                            padding: 'var(--spacing-lg)',
                            borderTop: '1px solid var(--color-border)',
                            display: 'flex',
                            gap: 'var(--spacing-md)',
                            justifyContent: 'flex-end',
                        }}>
                            <button className="btn btn-secondary" onClick={handleCopy}>📋 Copy to Clipboard</button>
                            <button className="btn btn-accent" onClick={handleDownload}>⬇️ Download main.tf</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ExportButton;
