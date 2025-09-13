// main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./input.css"; // Tailwind or global styles
import "./styles/styles.scss"; // Bootstrap styles
import { GlobalContextProvider } from "./context/AppContext";

// 🔹 React Query imports
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// 🔹 Create one QueryClient instance for the whole app
const queryClient = new QueryClient();

// Render the App inside #root
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* Wrap with React Query and your GlobalContext */}
    <QueryClientProvider client={queryClient}>
      <GlobalContextProvider>
        <App />
      </GlobalContextProvider>
    </QueryClientProvider>
  </React.StrictMode>
);
