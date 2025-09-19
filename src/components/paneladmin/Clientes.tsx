import React, { useState } from 'react';
import { Search, Filter, ChevronUp, ChevronDown } from 'lucide-react';
import { useTheme } from '../ThemeProvider';

const clientesData = [
  { 
    razonSocial: 'Abraham Ganem', 
    nombreComercial: 'Abraham Ganem', 
    identificacion: '11000530', 
    direccion: 'Montería', 
    ciudad: 'MONTERÍA/CÓRDOBA', 
    telefono: '3107381152', 
    correoElectronico: '', 
    nombreContacto: 'Abraham Ganem', 
    telefonoContacto: '3107381152', 
    comentariosCliente: '' 
  },
  { 
    razonSocial: 'ACEVEDO HANS', 
    nombreComercial: 'ACEVEDO HANS', 
    identificacion: '78703877', 
    direccion: 'BARRIO EL PARAÍSO', 
    ciudad: 'MONTERÍA/CÓRDOBA', 
    telefono: '3143780232', 
    correoElectronico: '', 
    nombreContacto: 'HANS ACEVEDO', 
    telefonoContacto: '3143780232', 
    comentariosCliente: '' 
  },
  { 
    razonSocial: 'ACEVEDO RAÚL', 
    nombreComercial: 'ACEVEDO RAÚL', 
    identificacion: '1003563005', 
    direccion: 'SAN BERNARDO DEL VIENTO', 
    ciudad: 'SAN BERNARDO DEL VIENTO/CÓRDOBA', 
    telefono: '3203863237', 
    correoElectronico: '', 
    nombreContacto: 'RAÚL ACEVEDO', 
    telefonoContacto: '3203863237', 
    comentariosCliente: '' 
  },
  { 
    razonSocial: 'Acosta Jhojan', 
    nombreComercial: 'Acosta Jhojan', 
    identificacion: '1007462655', 
    direccion: 'Montería', 
    ciudad: 'MONTERÍA/CÓRDOBA', 
    telefono: '3005692108', 
    correoElectronico: '', 
    nombreContacto: 'Jhojan Acosta', 
    telefonoContacto: '3005692108', 
    comentariosCliente: '' 
  },
  { 
    razonSocial: 'ADACARIBE SAS', 
    nombreComercial: 'ADACARIBE SAS', 
    identificacion: '901480999', 
    direccion: 'Cartagena', 
    ciudad: 'CARTAGENA/BOLÍVAR', 
    telefono: '3107054145', 
    correoElectronico: '', 
    nombreContacto: '', 
    telefonoContacto: '', 
    comentariosCliente: '' 
  },
  { 
    razonSocial: 'Agencia de Aduanas IMEX nivel 1 SAS', 
    nombreComercial: 'Agencia de Aduanas IMEX nivel 1 SAS', 
    identificacion: '890404087', 
    direccion: 'CR 66 #80-77', 
    ciudad: 'CARTAGENA/BOLÍVAR', 
    telefono: '3205682567', 
    correoElectronico: '', 
    nombreContacto: '', 
    telefonoContacto: '', 
    comentariosCliente: '' 
  },
  { 
    razonSocial: 'AGENCIA DE SERVICIOS LOGÍSTICOS', 
    nombreComercial: 'AGENCIA DE SERVICIOS LOGÍSTICOS', 
    identificacion: '900218342-6', 
    direccion: 'CRA 35A No. 16-120 ACOPI', 
    ciudad: 'YUMBO/VALLE DEL CAUCA', 
    telefono: '', 
    correoElectronico: '', 
    nombreContacto: '', 
    telefonoContacto: '', 
    comentariosCliente: '' 
  },
  { 
    razonSocial: 'Agroporvanda', 
    nombreComercial: 'Agroporvanda', 
    identificacion: '800421901', 
    direccion: 'Cr 66 # 80-77', 
    ciudad: 'MONTERÍA/CÓRDOBA', 
    telefono: '', 
    correoElectronico: '', 
    nombreContacto: '', 
    telefonoContacto: '', 
    comentariosCliente: '' 
  },
  { 
    razonSocial: 'AGUIRRE JULIO VALENTINA', 
    nombreComercial: 'AGUIRRE JULIO VALENTINA', 
    identificacion: '1192817948', 
    direccion: 'CLL 108 CRA 114 - 01', 
    ciudad: 'APARTADO/ANTIOQUIA', 
    telefono: '', 
    correoElectronico: '', 
    nombreContacto: '', 
    telefonoContacto: '', 
    comentariosCliente: '' 
  },
  { 
    razonSocial: 'Aislamientos Térmicos JC', 
    nombreComercial: 'Aislamientos Térmicos JC', 
    identificacion: '801711670', 
    direccion: 'Paseo Bolívar Calle Jorge Isaac N 46', 
    ciudad: 'CARTAGENA/BOLÍVAR', 
    telefono: '', 
    correoElectronico: '', 
    nombreContacto: '', 
    telefonoContacto: '', 
    comentariosCliente: '' 
  },
  { 
    razonSocial: 'AL- SAM INGENIERÍA SA', 
    nombreComercial: 'AL- SAM INGENIERÍA SA', 
    identificacion: '801945278­4', 
    direccion: 'Km 15 Turbará', 
    ciudad: 'BARRANQUILLA/ATLÁNTICO', 
    telefono: '', 
    correoElectronico: '', 
    nombreContacto: '', 
    telefonoContacto: '', 
    comentariosCliente: '' 
  },
  { 
    razonSocial: 'Alemán García José Elías', 
    nombreComercial: 'Alemán García José Elías', 
    identificacion: '1071353486', 
    direccion: 'San Carlos', 
    ciudad: 'SAN CARLOS/CÓRDOBA', 
    telefono: '', 
    correoElectronico: '', 
    nombreContacto: '', 
    telefonoContacto: '', 
    comentariosCliente: '' 
  },
  { 
    razonSocial: 'Alex Álvarez', 
    nombreComercial: 'Alex Álvarez', 
    identificacion: '1102805622', 
    direccion: 'Calle 63 #6-58 La Castellana', 
    ciudad: 'MONTERÍA/CÓRDOBA', 
    telefono: '', 
    correoElectronico: '', 
    nombreContacto: '', 
    telefonoContacto: '', 
    comentariosCliente: '' 
  },
  { 
    razonSocial: 'Alexander Bedoya', 
    nombreComercial: 'Alexander Bedoya', 
    identificacion: '15371605', 
    direccion: 'Cra 2 Calle 48', 
    ciudad: 'MONTERÍA/CÓRDOBA', 
    telefono: '', 
    correoElectronico: '', 
    nombreContacto: '', 
    telefonoContacto: '', 
    comentariosCliente: '' 
  },
  { 
    razonSocial: 'ALEXI RODRÍGUEZ RODRÍGUEZ', 
    nombreComercial: 'ALEXI RODRÍGUEZ RODRÍGUEZ', 
    identificacion: '73182937', 
    direccion: 'Avenida Pedro de Heredia Sector Lo Amador #19-126', 
    ciudad: 'CARTAGENA/BOLÍVAR', 
    telefono: '', 
    correoElectronico: '', 
    nombreContacto: '', 
    telefonoContacto: '', 
    comentariosCliente: '' 
  },
  { 
    razonSocial: 'ALMACENES EXITO S.A.', 
    nombreComercial: 'ALMACENES EXITO S.A.', 
    identificacion: '890900608-9', 
    direccion: 'EXITO LA CASTELLANA', 
    ciudad: 'CARTAGENA/BOLÍVAR', 
    telefono: '3054447821', 
    correoElectronico: '', 
    nombreContacto: '', 
    telefonoContacto: '', 
    comentariosCliente: '' 
  }
];

export default function Clientes() {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="p-4 h-full flex flex-col">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className={`text-xl font-semibold ${
            theme === 'light' ? 'text-gray-900' : 'text-white'
          }`}>Clientes</h1>
        </div>
        <div className="flex items-center space-x-3">
          <button className={`px-4 py-2 rounded-md text-sm transition-colors duration-200 ${
            theme === 'light'
              ? 'bg-mint-500 hover:bg-mint-600 text-white'
              : 'bg-lime-400 hover:bg-lime-500 text-black font-bold'
          }`}>
            Nuevo cliente
          </button>
        </div>
      </div>

      {/* Contenedor principal con scroll único */}
      <div className="flex-1 overflow-x-auto">
        <div className="min-w-max">
          {/* Encabezados de columnas fijas */}
          <div className="mb-4">
            <div className={`flex gap-6 text-xs font-medium uppercase tracking-wider ${
              theme === 'light' ? 'text-gray-600' : 'text-gray-300'
            }`}>
              <div className="w-64 px-3 flex items-center justify-between">
                <span className="flex items-center">
                  <Filter className="w-3 h-3 mr-1" />
                  Razón social
                </span>
                <div className="flex flex-col">
                  <ChevronUp className="w-3 h-3" />
                  <ChevronDown className="w-3 h-3 -mt-1" />
                </div>
              </div>
              <div className="w-64 px-3 flex items-center justify-between">
                <span>Nombre comercial</span>
                <div className="flex flex-col">
                  <ChevronUp className="w-3 h-3" />
                  <ChevronDown className="w-3 h-3 -mt-1" />
                </div>
              </div>
              <div className="w-40 px-3 flex items-center justify-between">
                <span>Identificación</span>
                <div className="flex flex-col">
                  <ChevronUp className="w-3 h-3" />
                  <ChevronDown className="w-3 h-3 -mt-1" />
                </div>
              </div>
              <div className="w-64 px-3 flex items-center justify-between">
                <span>Dirección</span>
                <div className="flex flex-col">
                  <ChevronUp className="w-3 h-3" />
                  <ChevronDown className="w-3 h-3 -mt-1" />
                </div>
              </div>
              <div className="w-56 px-3 flex items-center justify-between">
                <span>Ciudad</span>
                <div className="flex flex-col">
                  <ChevronUp className="w-3 h-3" />
                  <ChevronDown className="w-3 h-3 -mt-1" />
                </div>
              </div>
              <div className="w-40 px-3 flex items-center justify-between">
                <span>Teléfono</span>
                <div className="flex flex-col">
                  <ChevronUp className="w-3 h-3" />
                  <ChevronDown className="w-3 h-3 -mt-1" />
                </div>
              </div>
              <div className="w-48 px-3 flex items-center justify-between">
                <span>Correo electrónico</span>
                <div className="flex flex-col">
                  <ChevronUp className="w-3 h-3" />
                  <ChevronDown className="w-3 h-3 -mt-1" />
                </div>
              </div>
              <div className="w-48 px-3 flex items-center justify-between">
                <span>Nombre del contacto</span>
                <div className="flex flex-col">
                  <ChevronUp className="w-3 h-3" />
                  <ChevronDown className="w-3 h-3 -mt-1" />
                </div>
              </div>
              <div className="w-48 px-3 flex items-center justify-between">
                <span>Teléfono del contacto</span>
                <div className="flex flex-col">
                  <ChevronUp className="w-3 h-3" />
                  <ChevronDown className="w-3 h-3 -mt-1" />
                </div>
              </div>
              <div className="w-64 px-3 flex items-center justify-between">
                <span>Comentarios del cliente</span>
                <div className="flex flex-col">
                  <ChevronUp className="w-3 h-3" />
                  <ChevronDown className="w-3 h-3 -mt-1" />
                </div>
              </div>
            </div>
          </div>

          {/* Campos de filtro alineados con las columnas */}
          <div className="mb-6">
            <div className="flex gap-6 text-sm">
              <div className="w-64 px-3">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full px-3 py-2 border rounded text-sm transition-colors duration-200 ${
                    theme === 'light' 
                      ? 'border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:border-mint-500 focus:ring-1 focus:ring-mint-500' 
                      : 'border-lime-400/30 bg-dark-bg-secondary text-white placeholder-gray-400 focus:border-lime-400 focus:ring-1 focus:ring-lime-400'
                  }`}
                  placeholder=""
                />
              </div>
              <div className="w-64 px-3">
                <input
                  type="text"
                  className={`w-full px-3 py-2 border rounded text-sm ${
                    theme === 'light' 
                      ? 'border-gray-300 bg-white text-gray-900 placeholder-gray-500' 
                      : 'border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400'
                  }`}
                  placeholder=""
                />
              </div>
              <div className="w-40 px-3">
                <input
                  type="text"
                  className={`w-full px-3 py-2 border rounded text-sm ${
                    theme === 'light' 
                      ? 'border-gray-300 bg-white text-gray-900 placeholder-gray-500' 
                      : 'border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400'
                  }`}
                  placeholder=""
                />
              </div>
              <div className="w-64 px-3">
                <input
                  type="text"
                  className={`w-full px-3 py-2 border rounded text-sm ${
                    theme === 'light' 
                      ? 'border-gray-300 bg-white text-gray-900 placeholder-gray-500' 
                      : 'border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400'
                  }`}
                  placeholder=""
                />
              </div>
              <div className="w-56 px-3">
                <input
                  type="text"
                  className={`w-full px-3 py-2 border rounded text-sm ${
                    theme === 'light' 
                      ? 'border-gray-300 bg-white text-gray-900 placeholder-gray-500' 
                      : 'border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400'
                  }`}
                  placeholder=""
                />
              </div>
              <div className="w-40 px-3">
                <input
                  type="text"
                  className={`w-full px-3 py-2 border rounded text-sm ${
                    theme === 'light' 
                      ? 'border-gray-300 bg-white text-gray-900 placeholder-gray-500' 
                      : 'border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400'
                  }`}
                  placeholder=""
                />
              </div>
              <div className="w-48 px-3">
                <input
                  type="email"
                  className={`w-full px-3 py-2 border rounded text-sm ${
                    theme === 'light' 
                      ? 'border-gray-300 bg-white text-gray-900 placeholder-gray-500' 
                      : 'border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400'
                  }`}
                  placeholder=""
                />
              </div>
              <div className="w-48 px-3">
                <input
                  type="text"
                  className={`w-full px-3 py-2 border rounded text-sm ${
                    theme === 'light' 
                      ? 'border-gray-300 bg-white text-gray-900 placeholder-gray-500' 
                      : 'border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400'
                  }`}
                  placeholder=""
                />
              </div>
              <div className="w-48 px-3">
                <input
                  type="text"
                  className={`w-full px-3 py-2 border rounded text-sm ${
                    theme === 'light' 
                      ? 'border-gray-300 bg-white text-gray-900 placeholder-gray-500' 
                      : 'border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400'
                  }`}
                  placeholder=""
                />
              </div>
              <div className="w-64 px-3">
                <input
                  type="text"
                  className={`w-full px-3 py-2 border rounded text-sm ${
                    theme === 'light' 
                      ? 'border-gray-300 bg-white text-gray-900 placeholder-gray-500' 
                      : 'border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400'
                  }`}
                  placeholder=""
                />
              </div>
            </div>
          </div>

          {/* Tabla principal de clientes */}
          <div className={`shadow-sm rounded-lg border ${
            theme === 'light' 
              ? 'bg-white border-gray-200' 
              : 'bg-gray-800 border-gray-700'
          }`}>
            <div className="overflow-y-auto" style={{ maxHeight: 'calc(100vh - 350px)' }}>
              <div className={`${
                theme === 'light' ? 'bg-white' : 'bg-gray-800'
              }`}>
                {clientesData.map((cliente, index) => (
                  <div key={cliente.identificacion} className={`flex gap-6 py-4 transition-colors duration-150 border-b ${
                    theme === 'light'
                      ? `hover:bg-gray-50 border-gray-200 ${
                          index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'
                        }`
                      : `hover:bg-gray-700 border-gray-600 ${
                          index % 2 === 0 ? 'bg-gray-800' : 'bg-gray-900/30'
                        }`
                  }`}>
                    <div className="w-64 px-3 py-2">
                      <div className="flex items-center">
                        <Search className={`w-4 h-4 mr-2 ${
                          theme === 'light' ? 'text-gray-400' : 'text-gray-500'
                        }`} />
                        <span className={`text-sm ${
                          theme === 'light' ? 'text-gray-900' : 'text-gray-100'
                        }`}>{cliente.razonSocial}</span>
                      </div>
                    </div>
                    <div className={`w-64 px-3 py-2 text-sm ${
                      theme === 'light' ? 'text-gray-900' : 'text-gray-100'
                    }`}>
                      {cliente.nombreComercial}
                    </div>
                    <div className={`w-40 px-3 py-2 text-sm ${
                      theme === 'light' ? 'text-gray-900' : 'text-gray-100'
                    }`}>
                      {cliente.identificacion}
                    </div>
                    <div className={`w-64 px-3 py-2 text-sm truncate ${
                      theme === 'light' ? 'text-gray-900' : 'text-gray-100'
                    }`}>
                      {cliente.direccion}
                    </div>
                    <div className={`w-56 px-3 py-2 text-sm ${
                      theme === 'light' ? 'text-gray-900' : 'text-gray-100'
                    }`}>
                      {cliente.ciudad}
                    </div>
                    <div className={`w-40 px-3 py-2 text-sm ${
                      theme === 'light' ? 'text-gray-900' : 'text-gray-100'
                    }`}>
                      {cliente.telefono}
                    </div>
                    <div className={`w-48 px-3 py-2 text-sm truncate ${
                      theme === 'light' ? 'text-gray-900' : 'text-gray-100'
                    }`}>
                      {cliente.correoElectronico}
                    </div>
                    <div className={`w-48 px-3 py-2 text-sm ${
                      theme === 'light' ? 'text-gray-900' : 'text-gray-100'
                    }`}>
                      {cliente.nombreContacto}
                    </div>
                    <div className={`w-48 px-3 py-2 text-sm ${
                      theme === 'light' ? 'text-gray-900' : 'text-gray-100'
                    }`}>
                      {cliente.telefonoContacto}
                    </div>
                    <div className={`w-64 px-3 py-2 text-sm truncate ${
                      theme === 'light' ? 'text-gray-900' : 'text-gray-100'
                    }`}>
                      {cliente.comentariosCliente}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}