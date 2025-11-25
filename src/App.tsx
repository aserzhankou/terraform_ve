import { useState, useEffect } from 'react';
import ResourceLibrary from './components/ResourceLibrary';
import Canvas from './components/Canvas';
import ConfigModal from './components/ConfigModal';
import ProviderConfigModal from './components/ProviderConfigModal';
import ExportButton from './components/ExportButton';
import type { ResourceBlock, ProviderConfig } from './types';
import { resourceSchemas } from './data/resourceSchemas';
import './App.css';

// Load persisted blocks and provider config
const savedBlocks = typeof window !== 'undefined' ? localStorage.getItem('terraformBlocks') : null;
const initialBlocks: ResourceBlock[] = savedBlocks ? JSON.parse(savedBlocks) : [];
const savedProvider = typeof window !== 'undefined' ? localStorage.getItem('providerConfig') : null;
const initialProviderConfig: ProviderConfig | null = savedProvider ? JSON.parse(savedProvider) : null;

const App: React.FC = () => {
  const [blocks, setBlocks] = useState<ResourceBlock[]>(initialBlocks);
  const [isDragging, setIsDragging] = useState(false);
  const [editingBlock, setEditingBlock] = useState<ResourceBlock | null>(null);
  const [blockCounter, setBlockCounter] = useState(1);
  const [providerConfig, setProviderConfig] = useState<ProviderConfig | null>(initialProviderConfig);
  const [showProviderModal, setShowProviderModal] = useState(false);

  // Effect to save blocks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('terraformBlocks', JSON.stringify(blocks));
  }, [blocks]);

  // Effect to save providerConfig to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('providerConfig', JSON.stringify(providerConfig));
  }, [providerConfig]);

  const handleDragStart = (type: string) => {
    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const resourceType = e.dataTransfer.getData('resourceType');
    const schema = resourceSchemas.find(s => s.type === resourceType);

    if (!schema) return;

    // Create new block
    const newBlock: ResourceBlock = {
      id: `${resourceType}_${Date.now()}`,
      type: schema.type,
      name: `${schema.label} ${blockCounter}`,
      category: schema.category,
      label: schema.label,
      icon: schema.icon,
      color: schema.color,
      position: { x: 0, y: 0 },
      config: {},
      configured: false
    };

    setBlockCounter(prev => prev + 1);
    setBlocks(prev => [...prev, newBlock]);

    // Open config modal immediately
    setEditingBlock(newBlock);
  };

  const handleSaveConfig = (newConfig: Record<string, any>, instanceNames?: string[]) => {
    setBlocks(prev =>
      prev.map(block =>
        block.id === editingBlock?.id
          ? { ...block, config: newConfig, configured: true, instanceNames }
          : block
      )
    );

    setEditingBlock(null);
  };

  const handleCancelConfig = () => {
    // If the block was just created and not configured, remove it
    if (editingBlock && !editingBlock.configured) {
      setBlocks(prev => prev.filter(block => block.id !== editingBlock.id));
    }
    setEditingBlock(null);
  };

  const handleEditBlock = (block: ResourceBlock) => {
    setEditingBlock(block);
  };

  const handleDeleteBlock = (id: string) => {
    if (confirm('Are you sure you want to delete this resource?')) {
      setBlocks(prev => prev.filter(block => block.id !== id));
    }
  };

  const handleSaveProvider = (config: ProviderConfig) => {
    setProviderConfig(config);
    setShowProviderModal(false);
  };

  const handleCancelProvider = () => {
    setShowProviderModal(false);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header glass">
        <div className="header-content">
          <div className="header-title">
            <h1>
              <span className="logo-icon" style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '32px',
                height: '32px',
                marginRight: '8px'
              }}>
                <img src="/favicon.png" alt="Terraform" style={{ width: '28px', height: '28px' }} />
              </span>
              Terraform Visual Editor
            </h1>
            <p className="subtitle">Build infrastructure with drag and drop</p>
          </div>

          <div className="header-actions">
            <div className="stats">
              <div className="stat">
                <span className="stat-value">{blocks.length}</span>
                <span className="stat-label">Resources</span>
              </div>
              <div className="stat">
                <span className="stat-value">
                  {blocks.filter(b => b.configured).length}
                </span>
                <span className="stat-label">Configured</span>
              </div>
            </div>
            <button
              className="btn btn-secondary"
              onClick={() => setShowProviderModal(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)',
              }}
            >
              <span style={{ fontSize: '1.2rem' }}>⚙️</span>
              {providerConfig?.configured ? (
                <>
                  Provider: {providerConfig.provider.toUpperCase()}
                  <span className="badge badge-success" style={{ marginLeft: 'var(--spacing-xs)' }}>✓</span>
                </>
              ) : (
                'Configure Provider'
              )}
            </button>
            <ExportButton blocks={blocks} providerConfig={providerConfig} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        <ResourceLibrary
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        />
        <Canvas
          blocks={blocks}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onEditBlock={handleEditBlock}
          onDeleteBlock={handleDeleteBlock}
          isDragging={isDragging}
        />
      </main>

      {/* Config Modal */}
      {editingBlock && (
        <ConfigModal
          block={editingBlock}
          onSave={handleSaveConfig}
          onCancel={handleCancelConfig}
        />
      )}

      {/* Provider Config Modal */}
      {showProviderModal && (
        <ProviderConfigModal
          config={providerConfig}
          onSave={handleSaveProvider}
          onCancel={handleCancelProvider}
        />
      )}

      {/* Footer */}
      <footer style={{
        padding: 'var(--spacing-md)',
        borderTop: '1px solid var(--color-border)',
        background: 'var(--color-bg-secondary)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '0.75rem',
        color: 'var(--color-text-tertiary)',
      }}>
        <div>
          Version <span className="badge badge-primary" style={{ fontSize: '0.65rem' }}>0.0.1-alpha</span>
        </div>
        <div>
          © Alexander Serzhankou, 2025
        </div>
      </footer>
    </div>
  );
}

export default App;
