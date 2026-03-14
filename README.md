# Simple Weather App

This project is a straightforward web application that allows users to fetch and display current weather information for any city worldwide. It's built with React.js and styled using Tailwind CSS, providing a clean and responsive user interface.

## Features

*   **City Search**: Enter a city name to get its current weather.
*   **Real-time Data**: Displays temperature, weather condition, humidity, and wind speed.
*   **Loading Indicator**: Shows a visual indicator while fetching weather data.
*   **Error Handling**: Provides feedback for invalid city names or network issues.
*   **Responsive Design**: Built with Tailwind CSS for a modern and adaptable look across different screen sizes.

## Technologies Used

*   **React.js**: For building the user interface.
*   **Tailwind CSS**: For utility-first styling.
*   **JavaScript**: The primary language for application logic.
*   **Vite**: A fast build tool for front-end development.

## Setup and Installation

Follow these steps to get the project up and running on your local machine.

### Prerequisites

*   Node.js (LTS version recommended)
*   npm or yarn

### Steps

1.  **Clone the repository** (if this were a real repo):
    ```bash
    git clone <repository-url>
    cd simple-weather-app
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    # or yarn install
    ```

3.  **Obtain an API Key**: 
    This application uses the OpenWeatherMap API for fetching weather data. You'll need to sign up for a free account and obtain an API key.
    *   Go to [OpenWeatherMap](https://openweathermap.org/api).
    *   Sign up and navigate to the 'API keys' tab in your profile.
    *   Copy your API key.

4.  **Create a `.env` file**: 
    In the root directory of the project, create a file named `.env` and add your API key like this:
    ```
    VITE_WEATHER_API_KEY=YOUR_OPENWEATHERMAP_API_KEY
    ```
    Replace `YOUR_OPENWEATHERMAP_API_KEY` with the key you obtained from OpenWeatherMap.

5.  **Start the development server**:
    ```bash
    npm run dev
    # or yarn dev
    ```

    The application will typically open in your browser at `http://localhost:5173` (or another port if 5173 is in use).

## Project Structure

```
simple-weather-app/
├── public/
├── src/
│   ├── App.jsx           # Main application component
│   ├── index.css         # Tailwind CSS imports
│   ├── main.jsx          # Entry point for React application
│   └── assets/
├── .env.example          # Example for environment variables
├── package.json          # Project dependencies and scripts
├── postcss.config.js     # PostCSS configuration for Tailwind
├── tailwind.config.js    # Tailwind CSS configuration
└── vite.config.js        # Vite build tool configuration
```
