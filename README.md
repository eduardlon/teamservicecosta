# TeamServiceCosta

## Descripción

Sistema de gestión integral para servicios técnicos de equipos de limpieza. TeamServiceCosta es una aplicación web moderna que permite administrar la recepción, diagnóstico y mantenimiento de equipos de limpieza como hidrolavadoras, aspiradoras y otros dispositivos.

## Características Principales

- **Panel de Administración**: Interfaz completa para gestionar todos los aspectos del negocio
- **Recepción de Equipos**: Sistema de registro detallado para equipos que ingresan al taller
- **Diagnósticos Técnicos**: Herramientas para documentar problemas y soluciones
- **Generación de Documentos**: Creación automática de documentos Word para reportes y facturas
- **Gestión de Clientes**: Base de datos completa de clientes y sus equipos
- **Seguimiento de Mantenimientos**: Historial completo de servicios realizados

## Tecnologías Utilizadas

- **Frontend**: Next.js 14 con TypeScript
- **Estilos**: Tailwind CSS
- **Base de Datos**: Supabase
- **Autenticación**: Supabase Auth
- **Generación de Documentos**: docxtemplater
- **Iconos**: Lucide React
- **Gestión de Estado**: Zustand

## Instalación

### Prerrequisitos

- Node.js 18 o superior
- npm o pnpm
- Cuenta de Supabase

### Pasos de Instalación

1. Clona el repositorio:
```bash
git clone [URL_DEL_REPOSITORIO]
cd teamservicecosta
```

2. Instala las dependencias:
```bash
npm install
# o
pnpm install
```

3. Configura las variables de entorno:
```bash
cp .env.example .env.local
```

Edita `.env.local` con tus credenciales de Supabase:
```
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_anon_key
```

4. Ejecuta el servidor de desarrollo:
```bash
npm run dev
# o
pnpm dev
```

5. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Estructura del Proyecto

```
teamservicecosta/
├── src/
│   ├── app/                 # App Router de Next.js
│   │   ├── paneladmin/      # Panel de administración
│   │   └── globals.css      # Estilos globales
│   ├── components/          # Componentes reutilizables
│   │   ├── ui/              # Componentes de UI base
│   │   └── paneladmin/      # Componentes específicos del panel
│   ├── hooks/               # Custom hooks
│   ├── utils/               # Utilidades y helpers
│   └── types/               # Definiciones de tipos TypeScript
├── public/                  # Archivos estáticos
├── supabase/               # Configuración de Supabase
└── docs/                   # Documentación adicional
```

## Funcionalidades Principales

### Panel de Administración
- Dashboard con métricas del negocio
- Gestión de equipos y clientes
- Generación de reportes
- Configuración del sistema

### Recepción de Equipos
- Formulario detallado de ingreso
- Captura de datos del cliente
- Registro de problemas reportados
- Asignación de técnicos

### Diagnósticos
- Evaluación técnica de equipos
- Registro de problemas encontrados
- Estimación de costos de reparación
- Seguimiento de estado

### Generación de Documentos
- Órdenes de trabajo
- Presupuestos
- Facturas
- Reportes de mantenimiento

## Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter
- `npm run type-check` - Verifica los tipos de TypeScript

## Configuración de Base de Datos

El proyecto utiliza Supabase como base de datos. Las tablas principales incluyen:

- `clientes` - Información de clientes
- `equipos` - Registro de equipos
- `diagnosticos` - Evaluaciones técnicas
- `mantenimientos` - Historial de servicios
- `usuarios` - Gestión de usuarios del sistema

## Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## Contacto

TeamServiceCosta - [email@teamservicecosta.com]

Link del Proyecto: [https://github.com/usuario/teamservicecosta]

## Agradecimientos

- Next.js por el framework
- Supabase por los servicios de backend
- Tailwind CSS por el sistema de estilos
- La comunidad open source por las herramientas utilizadas