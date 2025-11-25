export type FieldType = 'string' | 'number' | 'boolean' | 'select' | 'list' | 'map' | 'object';

export interface FieldSchema {
  name: string;
  type: FieldType;
  label: string;
  description?: string;
  required: boolean;
  default?: any;
  options?: string[];
  fields?: FieldSchema[];
  placeholder?: string;
}

export interface ResourceSchema {
  type: string;
  category: string;
  label: string;
  description: string;
  icon: string;
  color: string;
  fields: FieldSchema[];
}

export interface ResourceBlock {
  id: string;
  type: string;
  name: string;
  category: string;
  label: string;
  icon: string;
  color: string;
  position: { x: number; y: number };
  config: Record<string, any>;
  configured: boolean;
  instanceNames?: string[];
}

export interface CanvasPosition {
  x: number;
  y: number;
}

export type ResourceCategory = 'compute' | 'storage' | 'network' | 'database' | 'serverless' | 'security';

export interface ProviderConfig {
  provider: 'aws' | 'azure' | 'gcp';
  region?: string;
  profile?: string;
  accessKey?: string;
  secretKey?: string;
  version?: string;
  configured: boolean;
}

