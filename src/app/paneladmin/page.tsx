'use client'

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Menu } from 'lucide-react';
import { useTheme } from '../../components/ThemeProvider';
import { ThemeToggle } from '../../components/ThemeToggle';
import { ThemeInitializer } from '../../components/ThemeInitializer';
import Sidebar from '../../components/paneladmin/Sidebar';
import Dashboard from '../../components/paneladmin/Dashboard';
import Ordenes from '../../components/paneladmin/Ordenes';
import Clientes from '../../components/paneladmin/Clientes';
import Documentacion from '../../components/paneladmin/Documentacion';
import AsignarOrden from '../../components/paneladmin/AsignarOrden';
import HojasDeVida from '../../components/paneladmin/HojasDeVida';
import Legalizacion from '../../components/paneladmin/Legalizacion';
import Accesorios from '../../components/paneladmin/Accesorios';
import UserProfileDropdown from '../../components/paneladmin/UserProfileDropdown';
import LogoutConfirmModal from '../../components/paneladmin/LogoutConfirmModal';
import { NotificationBell } from '../../components/NotificationBell';

interface UserSession {
  email: string;
  role: string;
  isAuthenticated: boolean;
  loginTime: string;
}

export default function PanelAdmin() {
  const [userSession, setUserSession] = useState<UserSession | null>(null);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const router = useRouter();
  const { theme } = useTheme();


  // Función para cambiar de sección
  const handleSectionChange = (section: string) => {
    setActiveSection(section);
  };

  useEffect(() => {
    const session = localStorage.getItem('userSession');
    if (session) {
      const parsedSession = JSON.parse(session);
      if (parsedSession.isAuthenticated && parsedSession.role === 'admin') {
        setUserSession(parsedSession);
      } else {
        router.push('/');
      }
    } else {
      router.push('/');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('userSession');
    router.push('/');
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard onSectionChange={setActiveSection} />;
      case 'documentacion':
        return <Documentacion />;
      case 'ordenes':
        return <Ordenes />;
      case 'asignar':
        return <AsignarOrden />;
      case 'clientes':
        return <Clientes />;
      case 'accesorios':
      case 'marcas':
      case 'modelos':
      case 'inventario':
      case 'tipos-ordenes':
      case 'tipos-modelos':
      case 'formularios':
        return <Accesorios activeTab={activeSection} />;
      case 'hojas-de-vida':
        return <HojasDeVida />;
      case 'informes':
        return (
          <div className="p-6">
            <h1 className={`text-2xl font-bold mb-6 ${
              theme === 'light' ? 'text-gray-900' : 'text-white'
            }`}>
              Informes y Reportes
            </h1>
            <div className={`p-8 rounded-lg border-2 border-dashed ${
              theme === 'light' ? 'border-gray-300 bg-gray-50' : 'border-gray-600 bg-gray-800'
            }`}>
              <p className={`text-center ${
                theme === 'light' ? 'text-gray-600' : 'text-gray-400'
              }`}>
                Módulo de informes en desarrollo
              </p>
            </div>
          </div>
        );
      case 'legalizacion':
        return <Legalizacion />;
      case 'configuracion':
        return (
          <div className="p-6">
            <h1 className={`text-2xl font-bold mb-6 ${
              theme === 'light' ? 'text-gray-900' : 'text-white'
            }`}>
              Configuración del Sistema
            </h1>
            <div className={`p-8 rounded-lg border-2 border-dashed ${
              theme === 'light' ? 'border-gray-300 bg-gray-50' : 'border-gray-600 bg-gray-800'
            }`}>
              <p className={`text-center ${
                theme === 'light' ? 'text-gray-600' : 'text-gray-400'
              }`}>
                Módulo de configuración en desarrollo
              </p>
            </div>
          </div>
        );
      default:
        return <Dashboard onSectionChange={setActiveSection} />;
    }
  };

  if (!userSession) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className={`admin-panel flex h-screen ${
      theme === 'light' ? 'bg-gray-50' : 'bg-gray-900'
    }`}>
      <ThemeInitializer />
      <Sidebar 
        activeSection={activeSection} 
        onSectionChange={handleSectionChange}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      
      {/* Header */}
      <header className={`fixed top-0 right-0 h-16 transition-all duration-300 z-10 ${
        isCollapsed ? 'left-16' : 'left-64'
      } lg:${isCollapsed ? 'left-16' : 'left-64'} left-0 ${
        theme === 'light' 
          ? 'bg-white border-b border-gray-200 shadow-sm' 
          : 'bg-gray-800 border-b border-gray-700 shadow-sm'
      }`}>
        <div className="h-full px-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Botón toggle sidebar solo para móvil */}
            <button
              onClick={() => setSidebarOpen(true)}
              className={`lg:hidden p-2 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 ${
                theme === 'light'
                  ? 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700'
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
            
            <h1 className={`text-xl font-semibold ${
              theme === 'light' ? 'text-gray-900' : 'text-white'
            }`}>
              Panel de Administración
            </h1>
          </div>
          <div className="flex items-center space-x-3">
            <NotificationBell />
            <ThemeToggle />
            <UserProfileDropdown onLogout={handleLogout} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={`flex-1 overflow-auto pt-16 p-6 transition-all duration-300 ${
        isCollapsed ? 'ml-16' : 'ml-64'
      } lg:${isCollapsed ? 'ml-16' : 'ml-64'} ml-0 ${
        theme === 'light' ? 'bg-gray-50' : 'bg-gray-900'
      }`}>
        {renderActiveSection()}
      </main>
    </div>
  );
}