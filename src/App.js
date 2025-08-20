import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './assets/css/App.css';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div className="flex min-h-screen bg-[#040404]">
        <Sidebar />
        <MainContent />
      </div>
    ),
  },
  {
    path: "/search",
    element: (
      <div className="flex min-h-screen bg-[#040404]">
        <Sidebar />
        <MainContent />
      </div>
    ),
  },
  {
    path: "/tv-shows",
    element: (
      <div className="flex min-h-screen bg-[#040404]">
        <Sidebar />
        <MainContent />
      </div>
    ),
  },
  {
    path: "/movies",
    element: (
      <div className="flex min-h-screen bg-[#040404]">
        <Sidebar />
        <MainContent />
      </div>
    ),
  },
  {
    path: "/genres",
    element: (
      <div className="flex min-h-screen bg-[#040404]">
        <Sidebar />
        <MainContent />
      </div>
    ),
  },
  {
    path: "/watch-later",
    element: (
      <div className="flex min-h-screen bg-[#040404]">
        <Sidebar />
        <MainContent />
      </div>
    ),
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
