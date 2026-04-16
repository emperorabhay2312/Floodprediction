# FloodGuard AI: Time-Series Flood Demand Prediction

## Project Overview
This project demonstrates the application of Deep Learning, specifically **Long Short-Term Memory (LSTM)** networks, for predicting flood demand and water levels based on multi-variate time-series data.

## Key Features
- **LSTM Forecasting Engine**: Captures non-linear temporal dependencies in hydrological data.
- **Interactive Dashboard**: Real-time visualization of historical vs. predicted water levels.
- **Hyperparameter Tuning**: Simulate the effect of learning rates and lookback windows on model performance.
- **AI Insights**: Integrated Gemini AI to provide technical analysis of the model architecture.
- **Professional UI**: Built with React, Tailwind CSS, and Recharts for a production-grade experience.

## Technical Stack
- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Charts**: Recharts
- **AI**: Google Gemini API (@google/genai)

## How to Run
1. Ensure `GEMINI_API_KEY` is set in your environment.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the development server.
4. Open the provided URL to interact with the dashboard.

## Methodology
The model uses a stacked LSTM architecture with Dropout regularization. It processes features such as Rainfall Intensity, River Level, and Soil Moisture to predict future flood risks.
