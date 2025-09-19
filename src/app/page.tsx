"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock, User, Sun, Moon } from 'lucide-react';
import { useTheme } from "../components/ThemeProvider";
import { useRouter } from 'next/navigation';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const { theme, setTheme, mounted } = useTheme();

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    console.log('🎨 Login: Tema cambiado a:', newTheme);
  };

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simular delay de autenticación
    setTimeout(() => {
      console.log("Login attempt:", { email, password, rememberMe });
      
      // Credenciales hardcodeadas
      const credentials = {
        'admin': { password: 'admin123', role: 'admin', redirect: '/paneladmin' },
        'tecnico': { password: 'tecnico123', role: 'tecnico', redirect: '/tecnico' }
      };
      
      const user = credentials[email as keyof typeof credentials];
      
      if (user && user.password === password) {
        // Guardar sesión en localStorage
        const sessionData = {
          email,
          role: user.role,
          isAuthenticated: true,
          loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('userSession', JSON.stringify(sessionData));
        
        console.log('✅ Login exitoso:', sessionData);
        
        // Redireccionar según el rol
        router.push(user.redirect);
      } else {
        console.log('❌ Credenciales incorrectas');
        alert('Credenciales incorrectas. Intenta con:\n\nAdministrador: admin / admin123\nTécnico: tecnico / tecnico123');
      }
      
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="login-page min-h-screen relative overflow-hidden">
      {/* Imagen de fondo */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/img/aspiradora.jpg')",
        }}
      >
        {/* Overlay para mejorar legibilidad */}
        <div className="absolute inset-0 bg-black/40 dark:bg-black/60" />
      </div>
      
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-slate-400/15 to-slate-600/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-gray-400/15 to-slate-700/15 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-slate-300/10 to-slate-500/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      {/* Botón de cambio de tema */}
      <div className="absolute top-4 right-4 z-20">
        {mounted && (
          <button
            onClick={toggleTheme}
            className="inline-flex items-center justify-center rounded-lg w-12 h-12 bg-white/10 dark:bg-gray-800/60 backdrop-blur-sm border border-white/20 dark:border-gray-700/50 hover:bg-white/20 dark:hover:bg-gray-700/70 transition-all duration-200 hover:scale-105 shadow-lg"
            aria-label={`Cambiar a modo ${theme === 'light' ? 'oscuro' : 'claro'}`}
            title={`Modo ${theme === 'light' ? 'claro' : 'oscuro'} activo`}
          >
            {theme === "light" ? (
              <Sun className="h-6 w-6 text-yellow-500" />
            ) : (
              <Moon className="h-6 w-6 text-blue-300" />
            )}
          </button>
        )}
      </div>

      {/* Contenedor principal */}
      <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
        <div className="w-full max-w-md">
          {/* Formulario de login integrado */}
          <div 
            className={`backdrop-blur-xl rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-300 animate-fade-in border-2 ${
              theme === 'light' 
                ? 'bg-white/98 border-slate-200/60 shadow-slate-300/50'
                : 'bg-gray-800/95 border-gray-700/70'
            }`}
          >
            {/* Header con logo y nombre de la empresa */}
            <div className="text-center mb-8">
              <div className="flex flex-col items-center justify-center mb-4">
                {/* Logo como texto estilizado con imagen */}
                <div 
                  className={`relative px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 mb-3 group overflow-hidden ${
                    theme === 'light'
                      ? 'bg-white border-2 border-slate-200'
                      : 'bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900'
                  }`}
                >
                  {/* Efecto de brillo */}
                  <div 
                    className={`absolute inset-0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ${
                      theme === 'light'
                        ? 'bg-gradient-to-r from-transparent via-blue-200/30 to-transparent'
                        : 'bg-gradient-to-r from-transparent via-white/20 to-transparent'
                    }`} 
                  />
                  
                  {/* Logo imagen centrado con máximo espacio */}
                  <div className="flex items-center justify-center relative z-10">
                    <img 
                      src="/img/logo.jpg" 
                      alt="TeamServiceCosta Logo" 
                      className="h-12 w-auto max-w-full rounded-lg object-contain object-center shadow-md group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  
                  {/* Decoración adicional */}
                  <div 
                    className={`absolute -top-1 -right-1 w-6 h-6 rounded-full opacity-80 group-hover:opacity-100 transition-opacity duration-300 ${
                      theme === 'light' ? 'bg-blue-500' : 'bg-amber-500'
                    }`} 
                  />
                  <div 
                    className={`absolute -bottom-1 -left-1 w-4 h-4 rounded-full opacity-60 group-hover:opacity-90 transition-opacity duration-300 ${
                      theme === 'light' ? 'bg-slate-300' : 'bg-slate-400'
                    }`} 
                  />
                </div>
              </div>
              <p className={`text-sm ${
                theme === 'light' ? 'text-slate-600' : 'text-gray-400'
              }`}>
                Acceso al sistema administrativo
              </p>
              {/* Debug - remover después */}
              {mounted && (
                <p className="text-xs mt-2 px-2 py-1 bg-black/20 text-white rounded">
                  Tema actual: {theme}
                </p>
              )}
            </div>

            {/* Formulario */}
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Campo de Email/Usuario */}
              <div className="group">
                <label 
                  htmlFor="email" 
                  className={`block text-sm font-semibold mb-2 ${
                    theme === 'light' ? 'text-slate-700' : 'text-gray-300'
                  }`}
                >
                  Usuario o Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className={`h-5 w-5 transition-colors duration-200 ${
                      focusedField === 'email' 
                        ? (theme === 'light' ? 'text-blue-600' : 'text-slate-400')
                        : (theme === 'light' ? 'text-slate-400' : 'text-gray-500')
                    }`} />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="text"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl focus:ring-2 focus:border-transparent outline-none transition-all duration-200 ${
                      theme === 'light'
                        ? 'bg-slate-50/80 border-slate-300 text-slate-900 placeholder-slate-500 hover:bg-slate-100/90 focus:ring-blue-500 focus:bg-white'
                        : 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 hover:bg-gray-700/70 focus:ring-slate-400'
                    }`}
                    placeholder="admin o tecnico"
                  />
                </div>
              </div>

              {/* Campo de Contraseña */}
              <div className="group">
                <label 
                  htmlFor="password" 
                  className={`block text-sm font-semibold mb-2 ${
                    theme === 'light' ? 'text-slate-700' : 'text-gray-300'
                  }`}
                >
                  Contraseña
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className={`h-5 w-5 transition-colors duration-200 ${
                      focusedField === 'password'
                        ? (theme === 'light' ? 'text-blue-600' : 'text-slate-400')
                        : (theme === 'light' ? 'text-slate-400' : 'text-gray-500')
                    }`} />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full pl-12 pr-12 py-4 border-2 rounded-xl focus:ring-2 focus:border-transparent outline-none transition-all duration-200 ${
                      theme === 'light'
                        ? 'bg-slate-50/80 border-slate-300 text-slate-900 placeholder-slate-500 hover:bg-slate-100/90 focus:ring-blue-500 focus:bg-white'
                        : 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 hover:bg-gray-700/70 focus:ring-slate-400'
                    }`}
                    placeholder="Introduce tu contraseña"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute inset-y-0 right-0 pr-4 flex items-center rounded-r-xl transition-colors duration-200 ${
                      theme === 'light' ? 'hover:bg-gray-100' : 'hover:bg-gray-600'
                    }`}
                  >
                    {showPassword ? (
                      <EyeOff className={`h-5 w-5 transition-colors duration-200 ${
                        theme === 'light' ? 'text-slate-400 hover:text-slate-600' : 'text-gray-400 hover:text-gray-300'
                      }`} />
                    ) : (
                      <Eye className={`h-5 w-5 transition-colors duration-200 ${
                        theme === 'light' ? 'text-slate-400 hover:text-slate-600' : 'text-gray-400 hover:text-gray-300'
                      }`} />
                    )}
                  </button>
                </div>
              </div>

              {/* Opciones adicionales */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-slate-600 focus:ring-slate-500 border-gray-300 rounded transition-colors duration-200"
                  />
                  <label 
                    htmlFor="remember-me" 
                    className={`ml-3 text-sm transition-colors duration-200 ${
                      theme === 'light' 
                        ? 'text-slate-600 hover:text-slate-800' 
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    Recordar sesión
                  </label>
                </div>
                <div className="text-sm">
                  <a 
                    href="#" 
                    className={`font-medium transition-colors duration-200 hover:underline ${
                      theme === 'light'
                        ? 'text-blue-600 hover:text-blue-700'
                        : 'text-slate-400 hover:text-slate-300'
                    }`}
                  >
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>
              </div>

              {/* Botón de Iniciar Sesión */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full group relative overflow-hidden font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl disabled:shadow-md transition-all duration-300 transform hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed ${
                  theme === 'light'
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-slate-400 disabled:to-slate-500 text-white'
                    : 'bg-gradient-to-r from-slate-600 to-slate-800 hover:from-slate-700 hover:to-slate-900 disabled:from-gray-400 disabled:to-gray-500 text-white'
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <div className="relative flex items-center justify-center space-x-2">
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Iniciando sesión...</span>
                    </>
                  ) : (
                    <>
                      <User className="w-5 h-5" />
                      <span>Iniciar Sesión</span>
                    </>
                  )}
                </div>
              </button>
            </form>

            {/* Credenciales de prueba */}
            <div 
              className={`mt-6 pt-4 border-t text-center ${
                theme === 'light' ? 'border-slate-200' : 'border-gray-700'
              }`}
            >
              <p className={`text-xs font-semibold mb-2 ${
                theme === 'light' ? 'text-slate-600' : 'text-gray-300'
              }`}>
                🔑 Credenciales de prueba:
              </p>
              <div className={`text-xs space-y-1 ${
                theme === 'light' ? 'text-slate-500' : 'text-gray-400'
              }`}>
                <p><strong>Administrador:</strong> admin / admin123</p>
                <p><strong>Técnico:</strong> tecnico / tecnico123</p>
              </div>
              <p className={`text-xs mt-3 ${
                theme === 'light' ? 'text-slate-500' : 'text-gray-400'
              }`}>
                🔒 Sistema de autenticación simulado
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
