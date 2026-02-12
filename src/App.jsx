import React from "react";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Router from "./Router";
import { TimezoneProvider } from "./contexts/TimezoneContext";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <TimezoneProvider>
        <Router />
        <Toaster position="top-right" />
      </TimezoneProvider>
    </BrowserRouter>
  );
}
