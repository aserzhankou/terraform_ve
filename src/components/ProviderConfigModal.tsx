import React, { useState } from 'react';
import type { ProviderConfig } from '../types';

interface ProviderConfigModalProps {
    config: ProviderConfig | null;
    onSave: (config: ProviderConfig) => void;
    onCancel: () => void;
}

const ProviderConfigModal: React.FC<ProviderConfigModalProps> = ({ config, onSave, onCancel }) => {
    const [provider, setProvider] = useState<'aws' | 'azure' | 'gcp'>(config?.provider || 'aws');
    const [region, setRegion] = useState(config?.region || '');
    const [authMethod, setAuthMethod] = useState<'profile' | 'keys'>('profile');
    const [profile, setProfile] = useState(config?.profile || '');
    const [accessKey, setAccessKey] = useState(config?.accessKey || '');
    const [secretKey, setSecretKey] = useState(config?.secretKey || '');
    const [version, setVersion] = useState(config?.version || '');
    const [errors, setErrors] = useState<Record<string, string>>({});

    const awsRegions = [
        'us-east-1', 'us-east-2', 'us-west-1', 'us-west-2',
        'eu-west-1', 'eu-west-2', 'eu-central-1',
        'ap-south-1', 'ap-southeast-1', 'ap-southeast-2', 'ap-northeast-1'
    ];

    const providerVersions: Record<string, { recommended: string; options: string[] }> = {
        aws: {
            recommended: '~> 5.0',
            options: ['~> 5.0', '~> 4.0', '>= 5.0.0', '>= 4.0.0', '= 5.31.0', '= 4.67.0']
        },
        azure: {
            recommended: '~> 3.0',
            options: ['~> 3.0', '~> 2.0', '>= 3.0.0', '>= 2.0.0']
        },
        gcp: {
            recommended: '~> 5.0',
            options: ['~> 5.0', '~> 4.0', '>= 5.0.0', '>= 4.0.0']
        }
    };

    const validate = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (provider === 'aws' && !region) {
            newErrors.region = 'Region is required for AWS provider';
        }

        if (authMethod === 'profile' && !profile) {
            newErrors.profile = 'Profile name is required';
        }

        if (authMethod === 'keys') {
            if (!accessKey) newErrors.accessKey = 'Access key is required';
            if (!secretKey) newErrors.secretKey = 'Secret key is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = () => {
        if (validate()) {
            const newConfig: ProviderConfig = {
                provider,
                region,
                version: version || undefined,
                configured: true,
            };

            if (authMethod === 'profile') {
                newConfig.profile = profile;
            } else {
                newConfig.accessKey = accessKey;
                newConfig.secretKey = secretKey;
            }

            onSave(newConfig);
        }
    };

    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
                style={{ maxWidth: '600px' }}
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
                            <span style={{ fontSize: '1.5rem' }}>⚙️</span>
                            Configure Provider
                        </h2>
                        <p style={{
                            margin: 'var(--spacing-xs) 0 0 0',
                            fontSize: '0.875rem',
                            color: 'var(--color-text-secondary)',
                        }}>
                            Set up your cloud provider configuration
                        </p>
                    </div>
                    <button className="btn btn-ghost" onClick={onCancel}>✕</button>
                </div>

                {/* Body */}
                <div style={{
                    padding: 'var(--spacing-lg)',
                    overflowY: 'auto',
                    flex: 1,
                }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
                        {/* Provider Selection */}
                        <div>
                            <label className="label label-required">Provider</label>
                            <select
                                className="input"
                                value={provider}
                                onChange={(e) => setProvider(e.target.value as 'aws' | 'azure' | 'gcp')}
                            >
                                <option value="aws">AWS (Amazon Web Services)</option>
                                <option value="azure">Azure (Microsoft)</option>
                                <option value="gcp">GCP (Google Cloud)</option>
                            </select>
                        </div>

                        {/* Region */}
                        {provider === 'aws' && (
                            <div>
                                <label className="label label-required">Region</label>
                                <select
                                    className="input"
                                    value={region}
                                    onChange={(e) => setRegion(e.target.value)}
                                >
                                    <option value="">Select region</option>
                                    {awsRegions.map(r => (
                                        <option key={r} value={r}>{r}</option>
                                    ))}
                                </select>
                                {errors.region && (
                                    <p style={{
                                        fontSize: '0.75rem',
                                        color: 'var(--color-error)',
                                        margin: 'var(--spacing-xs) 0 0 0',
                                    }}>
                                        {errors.region}
                                    </p>
                                )}
                            </div>
                        )}

                        {/* Provider Version */}
                        <div>
                            <label className="label">Provider Version (optional)</label>
                            <p style={{
                                fontSize: '0.75rem',
                                color: 'var(--color-text-tertiary)',
                                margin: '0 0 var(--spacing-xs) 0',
                            }}>
                                Recommended: <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>{providerVersions[provider].recommended}</span>
                            </p>
                            <select
                                className="input"
                                value={version}
                                onChange={(e) => setVersion(e.target.value)}
                            >
                                <option value="">Latest (no constraint)</option>
                                {providerVersions[provider].options.map(v => (
                                    <option key={v} value={v}>{v}</option>
                                ))}
                            </select>
                            <p style={{
                                fontSize: '0.7rem',
                                color: 'var(--color-text-tertiary)',
                                margin: 'var(--spacing-xs) 0 0 0',
                            }}>
                                Supports semver: ~&gt; (pessimistic), &gt;= (greater than), = (exact)
                            </p>
                        </div>

                        {/* Authentication Method */}
                        <div>
                            <label className="label">Authentication Method</label>
                            <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                                <label className="flex items-center gap-sm cursor-pointer">
                                    <input
                                        type="radio"
                                        name="authMethod"
                                        value="profile"
                                        checked={authMethod === 'profile'}
                                        onChange={() => setAuthMethod('profile')}
                                        style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                                    />
                                    <span className="text-sm">AWS Profile</span>
                                </label>
                                <label className="flex items-center gap-sm cursor-pointer">
                                    <input
                                        type="radio"
                                        name="authMethod"
                                        value="keys"
                                        checked={authMethod === 'keys'}
                                        onChange={() => setAuthMethod('keys')}
                                        style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                                    />
                                    <span className="text-sm">Access Keys</span>
                                </label>
                            </div>
                        </div>

                        {/* Profile Name */}
                        {authMethod === 'profile' && (
                            <div>
                                <label className="label label-required">Profile Name</label>
                                <input
                                    type="text"
                                    className="input"
                                    value={profile}
                                    onChange={(e) => setProfile(e.target.value)}
                                    placeholder="default"
                                />
                                {errors.profile && (
                                    <p style={{
                                        fontSize: '0.75rem',
                                        color: 'var(--color-error)',
                                        margin: 'var(--spacing-xs) 0 0 0',
                                    }}>
                                        {errors.profile}
                                    </p>
                                )}
                            </div>
                        )}

                        {/* Access Keys */}
                        {authMethod === 'keys' && (
                            <>
                                <div>
                                    <label className="label label-required">Access Key ID</label>
                                    <input
                                        type="text"
                                        className="input"
                                        value={accessKey}
                                        onChange={(e) => setAccessKey(e.target.value)}
                                        placeholder="AKIAIOSFODNN7EXAMPLE"
                                    />
                                    {errors.accessKey && (
                                        <p style={{
                                            fontSize: '0.75rem',
                                            color: 'var(--color-error)',
                                            margin: 'var(--spacing-xs) 0 0 0',
                                        }}>
                                            {errors.accessKey}
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <label className="label label-required">Secret Access Key</label>
                                    <input
                                        type="password"
                                        className="input"
                                        value={secretKey}
                                        onChange={(e) => setSecretKey(e.target.value)}
                                        placeholder="wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
                                    />
                                    {errors.secretKey && (
                                        <p style={{
                                            fontSize: '0.75rem',
                                            color: 'var(--color-error)',
                                            margin: 'var(--spacing-xs) 0 0 0',
                                        }}>
                                            {errors.secretKey}
                                        </p>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div style={{
                    padding: 'var(--spacing-lg)',
                    borderTop: '1px solid var(--color-border)',
                    display: 'flex',
                    gap: 'var(--spacing-md)',
                    justifyContent: 'flex-end',
                }}>
                    <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
                    <button className="btn btn-primary" onClick={handleSave}>Save Configuration</button>
                </div>
            </div>
        </div>
    );
};

export default ProviderConfigModal;
