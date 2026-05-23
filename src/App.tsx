import { Routes, Route } from "react-router-dom";

// Páginas
import Home from "./pages/home/Home";
import PageTrade from "./pages/trade/PageTrade";
import LoginPage from "./pages/login/LoginPage";
import ProfilePage from "./pages/profile/Profile"; // 🌟 Aseguramos que el nombre coincida con tu componente
import PageIndex from "./pages/index/PageIndex";
import PageDeckBuilder from "./pages/deck/PageDeckBuilder";
import ProtectedRoute from "./components/routes_shield";
import AdminDashboard from "./pages/admin/dashboard";

// Hook de seguridad
import { useAuthShield } from "./hooks/useAuthShield";

/**
 * 🛡️ Subcomponente encargado de renderizar el ecosistema de rutas.
 */
function AppRoutes() {
  // Escudo activado
  useAuthShield();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/trade" element={<PageTrade />} />
      <Route path="/login" element={<LoginPage />} />

      {/* 🌟 Tus dos rutas de perfil corregidas */}
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/profile/:id" element={<ProfilePage />} />

      <Route path="/index" element={<PageIndex />} />
      <Route path="/deck-builder" element={<PageDeckBuilder />} />

      {/* Rutas protegidas de Admin */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminDashboard />} />
      </Route>
    </Routes>
  );
}

/**
 * 🚀 Componente raíz de la aplicación
 */
export default function App() {
  return <AppRoutes />;
}