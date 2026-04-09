# My Restaurant App

A full-stack restaurant management frontend built with React, TypeScript, Vite, and AWS Amplify.

## Overview

This application is a restaurant registry that allows authenticated users to:
- create new restaurant entries,
- view a live list of restaurants,
- delete restaurant entries,
- sign in/out using AWS Amplify authentication.

The UI is built with `react-bootstrap` and uses the Amplify Data client for real-time CRUD operations.

## Tech Stack

- React
- TypeScript
- Vite
- AWS Amplify
- AWS Amplify Data (Gen 2)
- React Bootstrap
- Bootstrap
- React Icons

## Features

- Authentication via `@aws-amplify/ui-react` `Authenticator`
- Real-time restaurant list updates using Amplify Data subscriptions
- Create and delete restaurant records
- Responsive Bootstrap layout
- Amplify backend configuration loaded from `amplify_outputs.json`

## Prerequisites

- Node.js 18+ recommended
- npm
- AWS account configured if you need to update or redeploy Amplify backend
- AWS Amplify CLI installed globally if you plan to modify backend resources:

```bash
npm install -g @aws-amplify/cli
```

## Installation

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

## Configuration

The frontend loads Amplify configuration from `amplify_outputs.json`. If you are using a fresh Amplify environment, make sure the following are available:

- Cognito User Pool for authentication
- Amplify Data backend API configured with the `Restaurant` model

If you need to reinitialize Amplify, use the `amplify/` folder and Amplify CLI commands in this repository.

## Run Locally

Start the development server:

```bash
npm run dev
```

Open the app in the browser at the URL shown by Vite, typically `http://localhost:5173`.

## Backend & Data Model

The Amplify Data schema defines a single `Restaurant` model with the following fields:

- `name` (string, required)
- `description` (string, required)
- `city` (string, required)

Authorization is configured for authenticated users only.

## Deployment

Build the application for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Troubleshooting

- If Amplify configuration fails, verify `amplify_outputs.json` is present and valid.
- If authentication does not work, confirm the AWS Cognito User Pool is correctly configured.
- For local UI issues, ensure dependencies are installed and run `npm run dev` again.

## Credits

Made at Qwasar SV -- Software Engineering School <img alt="Qwasar SV -- Software Engineering School's Logo" src="https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png" width="20px" />