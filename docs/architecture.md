# AI-Powered Data Analytics Dashboard - System Architecture

This document describes the high-level architecture, directory layout, and communication flow between components.

## System Topology

```mermaid
graph TD
    Client[React + Vite Frontend] <--> |REST API / JSON| Server[Express.js API Server]
    Server <--> |Mongoose ODM| DB[(MongoDB)]
    Server <--> |REST API| AIService[FastAPI AI Service]
```

## Data Flow

1. **User Interaction**: The user logs in and requests a data analytics dashboard view on the **React Client**.
2. **API Request**: The Client requests analytical charts from the **Express Server**.
3. **Database Retrieval**: The Express Server retrieves raw structured documents from **MongoDB** using Mongoose schemas.
4. **AI/ML Processing**: The Express Server forwards data payloads to the **FastAPI AI Service** for calculations (e.g., forecasting, regression, outlier detection).
5. **Enrichment & Response**: The Express Server receives the enriched dataset back from FastAPI, aggregates it if necessary, and returns it to the React Client.
6. **Visualization**: The Client renders visual charts using Tailwind CSS v4 styling.

## Component Responsibilities

### Client (`client/`)
- Single-page application built with React & Vite.
- Styled using Tailwind CSS v4 for UI responsiveness and visual aesthetics.
- Utilizes `/src/services` to abstract API communications to Express and/or FastAPI endpoints.

### Server (`server/`)
- Express.js application acting as the primary orchestration and API gateway.
- Handles user authentication, session management, permission checks, and DB access.
- Interacts with MongoDB via Mongoose.

### AI Service (`ai-service/`)
- Python-based FastAPI web service optimized for data operations.
- Houses machine learning models, statistical solvers, and numerical engines.
- Exposes quick endpoints to run analytics tasks asynchronously or synchronously.
