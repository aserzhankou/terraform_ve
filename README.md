# Terraform Visual Editor

A modern, drag-and-drop UI editor for creating Terraform infrastructure configurations. Built as part of the **Vibe Coding Challenge**.

## Overview

This visual editor simplifies the process of creating Terraform configurations by providing an intuitive interface where you can drag AWS resources onto a canvas, configure them through modal dialogs, and export production-ready `.tf` files.

## Features

- 🎨 **Visual drag-and-drop interface** - Intuitive canvas for building infrastructure
- 🔧 **AWS resource support** - EC2, S3, VPC, RDS with configurable properties
- 💾 **Auto-save** - State persists to localStorage across sessions
- 📥 **Export functionality** - Download generated Terraform configuration files
- 🎯 **Provider configuration** - Configure AWS provider settings (region, profile)
- 🎨 **Modern UI** - Clean, responsive design with official AWS branding

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

1. **Configure Provider** - Click the settings icon to set AWS region and profile
2. **Add Resources** - Drag resource blocks from the sidebar onto the canvas
3. **Configure** - Click on resources to open configuration modals
4. **Export** - Click "Download Terraform Files" to get your `.tf` files

## Available Resources

- **EC2 Instance** - Virtual servers with customizable instance types and AMIs
- **S3 Bucket** - Object storage with versioning and encryption options
- **VPC** - Virtual Private Cloud with configurable CIDR blocks
- **RDS Instance** - Managed relational databases (MySQL, PostgreSQL, etc.)

## Tech Stack

- React 19 + TypeScript
- Vite
- Vanilla CSS

## Author

**Alexander Serzhankou**

## License

MIT
