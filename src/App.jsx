import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import { EventProvider } from "./context/EventContext";
import { AuthProvider } from "./context/AuthContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Notification from "./components/Notification";
import LoadingFallback from "./components/LoadingFallback";

// Lazy load heavy pages
const Events = lazy(() => import("./pages/Events"));
const EventDetails = lazy(() => import("./pages/EventDetails"));
const Dashboard = lazy(() => import("./pages/Dashboard"));

function App() {

  return (

    <AuthProvider>

      <EventProvider>

        <Notification />

        <BrowserRouter>

          <Routes>

            <Route path="/" element={<Layout />}>

              <Route index element={<Home />} />

              <Route path="events" element={
                <Suspense fallback={<LoadingFallback />}>
                  <Events />
                </Suspense>
              } />

              <Route path="events/:id" element={
                <Suspense fallback={<LoadingFallback />}>
                  <EventDetails />
                </Suspense>
              } />

              <Route path="login" element={<Login />} />

              <Route element={<ProtectedRoute />}>

                <Route path="dashboard" element={
                  <Suspense fallback={<LoadingFallback />}>
                    <Dashboard />
                  </Suspense>
                } />

              </Route>

            </Route>

          </Routes>

        </BrowserRouter>

      </EventProvider>

    </AuthProvider>

  );
}

export default App;