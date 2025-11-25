import type { ResourceSchema } from '../types';

export const resourceSchemas: ResourceSchema[] = [
    // Compute Resources
    {
        type: 'aws_instance',
        category: 'compute',
        label: 'EC2 Instance',
        description: 'Virtual server in AWS cloud',
        icon: '/aws-icons/ec2.png',
        color: 'hsl(30, 85%, 60%)',
        fields: [
            {
                name: 'ami',
                type: 'string',
                label: 'AMI ID',
                description: 'Amazon Machine Image ID',
                required: true,
                placeholder: 'ami-0c55b159cbfafe1f0'
            },
            {
                name: 'instance_type',
                type: 'select',
                label: 'Instance Type',
                description: 'EC2 instance type',
                required: true,
                options: [
                    // T-series (Burstable)
                    't2.micro', 't2.small', 't2.medium', 't2.large', 't2.xlarge', 't2.2xlarge',
                    't3.micro', 't3.small', 't3.medium', 't3.large', 't3.xlarge', 't3.2xlarge',
                    't4g.micro', 't4g.small', 't4g.medium', 't4g.large', 't4g.xlarge', 't4g.2xlarge',
                    // M-series (General Purpose)
                    'm5.large', 'm5.xlarge', 'm5.2xlarge', 'm5.4xlarge', 'm5.8xlarge',
                    'm6i.large', 'm6i.xlarge', 'm6i.2xlarge', 'm6i.4xlarge', 'm6i.8xlarge',
                    // C-series (Compute Optimized)
                    'c5.large', 'c5.xlarge', 'c5.2xlarge', 'c5.4xlarge', 'c5.9xlarge',
                    'c6i.large', 'c6i.xlarge', 'c6i.2xlarge', 'c6i.4xlarge', 'c6i.8xlarge',
                    // R-series (Memory Optimized)
                    'r5.large', 'r5.xlarge', 'r5.2xlarge', 'r5.4xlarge', 'r5.8xlarge',
                    'r6i.large', 'r6i.xlarge', 'r6i.2xlarge', 'r6i.4xlarge', 'r6i.8xlarge'
                ],
                default: 't2.micro'
            },
            {
                name: 'key_name',
                type: 'string',
                label: 'Key Pair Name',
                description: 'SSH key pair name',
                required: false,
                placeholder: 'my-key-pair'
            },
            {
                name: 'subnet_id',
                type: 'string',
                label: 'Subnet ID',
                description: 'VPC subnet ID',
                required: false,
                placeholder: 'subnet-12345678'
            },
            {
                name: 'tags',
                type: 'map',
                label: 'Tags',
                description: 'Resource tags',
                required: false
            }
        ]
    },

    // Storage Resources
    {
        type: 'aws_s3_bucket',
        category: 'storage',
        label: 'S3 Bucket',
        description: 'Object storage bucket',
        icon: '/aws-icons/s3.png',
        color: 'hsl(145, 75%, 55%)',
        fields: [
            {
                name: 'bucket',
                type: 'string',
                label: 'Bucket Name',
                description: 'Globally unique bucket name',
                required: true,
                placeholder: 'my-unique-bucket-name'
            },
            {
                name: 'acl',
                type: 'select',
                label: 'ACL',
                description: 'Access control list',
                required: false,
                options: ['private', 'public-read', 'public-read-write', 'authenticated-read'],
                default: 'private'
            },
            {
                name: 'versioning',
                type: 'boolean',
                label: 'Enable Versioning',
                description: 'Enable bucket versioning',
                required: false,
                default: false
            },
            {
                name: 'tags',
                type: 'map',
                label: 'Tags',
                description: 'Resource tags',
                required: false
            }
        ]
    },

    // Network Resources
    {
        type: 'aws_vpc',
        category: 'network',
        label: 'VPC',
        description: 'Virtual Private Cloud',
        icon: '/aws-icons/vpc.png',
        color: '#8c4fff',
        fields: [
            {
                name: 'cidr_block',
                type: 'string',
                label: 'CIDR Block',
                description: 'IPv4 CIDR block for VPC',
                required: true,
                placeholder: '10.0.0.0/16'
            },
            {
                name: 'enable_dns_hostnames',
                type: 'boolean',
                label: 'Enable DNS Hostnames',
                description: 'Enable DNS hostnames in VPC',
                required: false,
                default: true
            },
            {
                name: 'enable_dns_support',
                type: 'boolean',
                label: 'Enable DNS Support',
                description: 'Enable DNS support in VPC',
                required: false,
                default: true
            },
            {
                name: 'tags',
                type: 'map',
                label: 'Tags',
                description: 'Resource tags',
                required: false
            }
        ]
    },

    {
        type: 'aws_subnet',
        category: 'network',
        label: 'Subnet',
        description: 'VPC subnet',
        icon: '/aws-icons/subnet.png',
        color: 'hsl(200, 75%, 55%)',
        fields: [
            {
                name: 'vpc_id',
                type: 'string',
                label: 'VPC ID',
                description: 'VPC ID to create subnet in',
                required: true,
                placeholder: 'vpc-12345678'
            },
            {
                name: 'subnet_type',
                type: 'select',
                label: 'Subnet Type',
                description: 'Private or public subnet',
                required: true,
                options: ['private', 'public'],
                default: 'private'
            },
            {
                name: 'cidr_block',
                type: 'string',
                label: 'CIDR Block',
                description: 'IPv4 CIDR block for subnet',
                required: true,
                placeholder: '10.0.1.0/24'
            },
            {
                name: 'availability_zone',
                type: 'string',
                label: 'Availability Zone',
                description: 'AZ for the subnet',
                required: false,
                placeholder: 'us-east-1a'
            },
            {
                name: 'map_public_ip_on_launch',
                type: 'boolean',
                label: 'Auto-assign Public IP',
                description: 'Auto-assign public IP on launch',
                required: false,
                default: false
            },
            {
                name: 'tags',
                type: 'map',
                label: 'Tags',
                description: 'Resource tags',
                required: false
            }
        ]
    },

    {
        type: 'aws_security_group',
        category: 'security',
        label: 'Security Group',
        description: 'Virtual firewall',
        icon: '/aws-icons/security-group.png',
        color: 'hsl(350, 75%, 60%)',
        fields: [
            {
                name: 'name',
                type: 'string',
                label: 'Name',
                description: 'Security group name',
                required: true,
                placeholder: 'my-security-group'
            },
            {
                name: 'description',
                type: 'string',
                label: 'Description',
                description: 'Security group description',
                required: true,
                placeholder: 'Allow inbound traffic'
            },
            {
                name: 'vpc_id',
                type: 'string',
                label: 'VPC ID',
                description: 'VPC ID',
                required: false,
                placeholder: 'vpc-12345678'
            },
            {
                name: 'tags',
                type: 'map',
                label: 'Tags',
                description: 'Resource tags',
                required: false
            }
        ]
    },

    // Database Resources
    {
        type: 'aws_db_instance',
        category: 'database',
        label: 'RDS Instance',
        description: 'Relational database instance',
        icon: '/aws-icons/rds.png',
        color: '#c925d1',
        fields: [
            {
                name: 'identifier',
                type: 'string',
                label: 'DB Identifier',
                description: 'Database instance identifier',
                required: true,
                placeholder: 'mydb'
            },
            {
                name: 'engine',
                type: 'select',
                label: 'Database Engine',
                description: 'Database engine type',
                required: true,
                options: ['mysql', 'postgres', 'mariadb', 'oracle-se2', 'sqlserver-ex'],
                default: 'postgres'
            },
            {
                name: 'engine_version',
                type: 'string',
                label: 'Engine Version',
                description: 'Database engine version',
                required: false,
                placeholder: '13.7'
            },
            {
                name: 'instance_class',
                type: 'select',
                label: 'Instance Class',
                description: 'Database instance class',
                required: true,
                options: ['db.t3.micro', 'db.t3.small', 'db.t3.medium', 'db.m5.large', 'db.m5.xlarge'],
                default: 'db.t3.micro'
            },
            {
                name: 'allocated_storage',
                type: 'number',
                label: 'Storage (GB)',
                description: 'Allocated storage in GB',
                required: true,
                default: 20
            },
            {
                name: 'username',
                type: 'string',
                label: 'Master Username',
                description: 'Master username',
                required: true,
                placeholder: 'admin'
            },
            {
                name: 'password',
                type: 'string',
                label: 'Master Password',
                description: 'Master password',
                required: true,
                placeholder: 'Enter secure password'
            },
            {
                name: 'skip_final_snapshot',
                type: 'boolean',
                label: 'Skip Final Snapshot',
                description: 'Skip final snapshot on deletion',
                required: false,
                default: true
            },
            {
                name: 'tags',
                type: 'map',
                label: 'Tags',
                description: 'Resource tags',
                required: false
            }
        ]
    },

    // Serverless Resources
    {
        type: 'aws_lambda_function',
        category: 'serverless',
        label: 'Lambda Function',
        description: 'Serverless function',
        icon: '/aws-icons/lambda.png',
        color: '#ed7100',
        fields: [
            {
                name: 'function_name',
                type: 'string',
                label: 'Function Name',
                description: 'Lambda function name',
                required: true,
                placeholder: 'my-function'
            },
            {
                name: 'runtime',
                type: 'select',
                label: 'Runtime',
                description: 'Lambda runtime',
                required: true,
                options: ['nodejs18.x', 'nodejs20.x', 'python3.9', 'python3.10', 'python3.11', 'java11', 'java17', 'go1.x'],
                default: 'python3.11'
            },
            {
                name: 'handler',
                type: 'string',
                label: 'Handler',
                description: 'Function handler',
                required: true,
                placeholder: 'index.handler'
            },
            {
                name: 'filename',
                type: 'string',
                label: 'Filename',
                description: 'Path to deployment package',
                required: true,
                placeholder: 'lambda_function.zip'
            },
            {
                name: 'role',
                type: 'string',
                label: 'IAM Role ARN',
                description: 'IAM role ARN for Lambda',
                required: true,
                placeholder: 'arn:aws:iam::123456789012:role/lambda-role'
            },
            {
                name: 'memory_size',
                type: 'number',
                label: 'Memory (MB)',
                description: 'Memory allocation in MB',
                required: false,
                default: 128
            },
            {
                name: 'timeout',
                type: 'number',
                label: 'Timeout (seconds)',
                description: 'Function timeout in seconds',
                required: false,
                default: 3
            },
            {
                name: 'tags',
                type: 'map',
                label: 'Tags',
                description: 'Resource tags',
                required: false
            }
        ]
    }
];

export const getCategoryColor = (category: string): string => {
    const colors: Record<string, string> = {
        compute: 'hsl(30, 85%, 60%)',
        storage: 'hsl(145, 75%, 55%)',
        network: 'hsl(210, 85%, 60%)',
        database: 'hsl(260, 75%, 60%)',
        serverless: 'hsl(40, 85%, 60%)',
        security: 'hsl(350, 75%, 60%)'
    };
    return colors[category] || 'hsl(180, 75%, 55%)';
};

export const getCategoryIcon = (category: string): string => {
    const icons: Record<string, string> = {
        compute: '🖥️',
        storage: '💾',
        network: '🌐',
        database: '🗄️',
        serverless: '⚡',
        security: '🛡️'
    };
    return icons[category] || '📦';
};
