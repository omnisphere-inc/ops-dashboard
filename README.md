# ops-dashboard

This is the **ops-dashboard** microservice, part of the **omnisphere-inc** organization.

## Technology Stack

- **Type**: Next.js Frontend Application
- **Framework**: Next.js 14, React 18
- **Language**: TypeScript

## Overview

This service is part of the Rippler demo ecosystem for impact propagation testing and dependency analysis.

## Service Configuration

See `.rippler/service.yaml` for service metadata and dependencies.

## Development

### Running the Next.js App

```bash
npm install
npm run dev
```

### Building for Production

```bash
npm run build
npm start
```

## API Endpoints

- `/` - Home page
- `/api/data/[id]` - API endpoint

## Dependencies

This service's dependencies are defined in the Rippler configuration and will be used for impact propagation analysis.

---

*Bootstrapped by: bootstrap_all_orgs.sh*
*Generated: 2025-11-24*
