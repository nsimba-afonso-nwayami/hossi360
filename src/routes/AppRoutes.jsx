import { Routes, Route } from "react-router-dom";

// Layouts
import SiteLayout from "../layouts/SiteLayout";
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";

// Proteção de rotas
//import PrivateRoute from "../routes/PrivateRoute";

//Site
import Home from "../pages/site/Home";
import Privacidade from "../pages/site/Privacidade";
import Termos from "../pages/site/Termos";
import NotFound from "../pages/site/NotFound";

//Autenticação
import Login from "../pages/auth/Login";
import Cadastrar from "../pages/auth/Cadastrar";
import RecuperarPassword from "../pages/auth/RecuperarPassword";
import RedefinirPassword from "../pages/auth/RedefinirPassword";
import VerificarEmail from "../pages/auth/VerificarEmail";

//Dashboard
import Dashboard from "../pages/dashboard/Dashboard";
import Projectos from "../pages/dashboard/Projectos";
import Planos from "../pages/dashboard/Planos";
import Actividades from "../pages/dashboard/Actividades";
import OrdensServico from "../pages/dashboard/OrdensServico";
import Calendario from "../pages/dashboard/Calendario";
import Reunioes from "../pages/dashboard/Reunioes";
import Produtividade from "../pages/dashboard/Produtividade";
import Relatorios from "../pages/dashboard/Relatorios";
import Equipa from "../pages/dashboard/Equipa";
import SuporteInterno from "../pages/dashboard/SuporteInterno";
import Compras from "../pages/dashboard/Compras";
import PlanosSuporte from "../pages/dashboard/PlanosSuporte";
import Seguranca from "../pages/dashboard/Seguranca";
import Configuracoes from "../pages/dashboard/Configuracoes";

export default function AppRoutes() {
  return (
    <Routes>
      {/*Rotas do site */}
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/privacidade" element={<Privacidade />} />
        <Route path="/termos" element={<Termos />} />
      </Route>

      {/* Rotas de autenticação */}
      <Route element={<AuthLayout />}>
        <Route path="/entrar" element={<Login />} />
        <Route path="/cadastrar" element={<Cadastrar />} />
        <Route path="/recuperar-password" element={<RecuperarPassword />} />
        <Route path="/redefinir-password" element={<RedefinirPassword />} />
        <Route path="/verificar-email" element={<VerificarEmail />} />
      </Route>

      {/*Rotas do dashboard*/}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard/">
          <Route path="" element={<Dashboard />} />
          <Route path="projectos" element={<Projectos />} />
          <Route path="planos" element={<Planos />} />
          <Route path="actividades" element={<Actividades />} />
          <Route path="ordens-servico" element={<OrdensServico />} />
          <Route path="calendario" element={<Calendario />} />
          <Route path="reunioes" element={<Reunioes />} />
          <Route path="produtividade" element={<Produtividade />} />
          <Route path="relatorios" element={<Relatorios />} />
          <Route path="equipa" element={<Equipa />} />
          <Route path="suporte-interno" element={<SuporteInterno />} />
          <Route path="compras" element={<Compras />} />
          <Route path="plano-suporte" element={<PlanosSuporte />} />
          <Route path="seguranca" element={<Seguranca />} />
          <Route path="configuracoes" element={<Configuracoes />} />
        </Route>
      </Route>

      {/*Rota NotFound*/}
      <Route path="*" element={<NotFound />} />
      
    </Routes>
  );
}
