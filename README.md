# AetherAI | Enterprise Weather Intelligence

AetherAI is a modern, enterprise-grade weather intelligence dashboard that delivers real-time meteorological tracking, automated geographic lookups, and deep atmospheric telemetry data. It combines clean UI design with robust live weather synchronization.

---

## Table of Contents
1. [Overview](#overview)
2. [Key Features](#key-features)
3. [Tech Stack](#tech-stack)
4. [Project Directory Structure](#project-directory-structure)
5. [Prerequisites](#prerequisites)
6. [Installation & Setup](#installation--setup)
7. [Running the Application](#running-the-application)
8. [Configuration Script (`setup.cjs`)](#configuration-script-setuptcjs)
9. [Theme Customization](#theme-customization)
10. [API Integration & Fallback Strategy](#api-integration--fallback-strategy)

---

## Overview
AetherAI provides users with accurate, live weather data for any location worldwide. Utilizing free open APIs alongside smart local fallback mechanisms, the application guarantees zero downtime and seamless UI rendering under any network condition.

---

## Key Features
* **Global City Search:** Query any city worldwide to instantly retrieve live coordinates, temperatures, and meteorological forecasts.
* **Atmospheric Telemetry:** Real-time monitoring of wind speed, wind direction, relative humidity, barometric pressure, dew point, visibility, and UV index.
* **Hourly & Daily Forecasts:** Interactive breakdowns showing hourly progression trends and a 5-day extended outlook.
* **Custom Light Purple Theme:** Includes a dedicated pastel light-purple theme configuration optimized for readability during light mode toggles.
* **Automated Setup Script:** Streamlines configuration via a custom Node.js script (`setup.cjs`).

---

## Tech Stack
* **Frontend:** React / Modern Component Architecture
* **State Management:** Custom Zustand/React Stores (`useWeatherStore.ts`)
* **Styling:** CSS Custom Properties (`globals.css`)
* **Environment & Automation:** Node.js (`setup.cjs`)
* **Data Sources:** Open-Meteo Geocoding & Weather Forecast APIs

---

## Project Directory Structure
```text
Weather app/
├── src/
│   ├── store/
│   │   └── useWeatherStore.ts    # Global state and live weather fetch logic
│   ├── styles/
│   │   └── globals.css           # Global stylesheets and theme configurations
│   ├── App.js (or App.tsx)       # Root application entry component
│   └── index.js (or main.tsx)    # React DOM injection point
├── setup.cjs                     # Environment validation and theme injection script
├── package.json                  # Project dependencies and npm scripts
└── README.md                     # Comprehensive project documentation

