# Sistema de Autenticación con Supabase - TeamServiceCosta

## 1. Resumen del Proyecto

Sistema de autenticación seguro con Supabase que implementa control de acceso basado en roles para la aplicación TeamServiceCosta. Permite dos tipos de usuarios: administradores con acceso completo y técnicos con acceso limitado al formulario de diagnóstico.

## 2. Roles de Usuario

### 2.1 Definición de Roles

| Rol | Método de Registro | Permisos Principales |
|-----|-------------------|---------------------|
| Administrador | Registro directo con código de administrador | Acceso completo al panel de administración, gestión de usuarios, todas las funcionalidades |
| Técnico | Registro con código de técnico o invitación | Acceso limitado solo al formulario de diagnóstico y envío de información |

### 2.2 Funcionalidades por Rol

**Administrador:**
1. **Panel de Administración**: Acceso completo a todas las secciones
2. **Gestión de Usuarios**: Crear, editar y eliminar usuarios técnicos
3. **Documentación**: Acceso completo al formulario de diagnóstico
4. **Reportes**: Visualización de todos los diagnósticos enviados
5. **Configuración**: Ajustes del sistema y plantillas

**Técnico:**
1. **Formulario de Diagnóstico**: Completar información del producto
2. **Envío de Diagnóstico**: Enviar información recopilada
3. **Historial Personal**: Ver sus propios diagnósticos enviados

## 3. Arquitectura del Sistema

### 3.1 Diagrama de Arquitectura

```mermaid
graph TD
    A[Usuario] --> B[Página de Login]
    B --> C[Supabase Auth]
    C --> D{Verificar Rol}
    D -->|Administrador| E[Panel Completo]
    D -->|Técnico| F[Interfaz Limitada]
    E --> G[Todas las Funcionalidades]
    F --> H[Solo Formulario Diagnóstico]
    
    subgraph "Supabase Backend"
        C
        I[Base de Datos]
        J[Auth Policies]
    end
    
    subgraph "Frontend React"
        B
        E
        F
        K[Context de Auth]
        L[Middleware de Rutas]
    end
```

### 3.2 Flujo de Autenticación

```mermaid
flowchart TD
    A[Inicio] --> B[Página de Login]
    B --> C[Ingresar Credenciales]
    C --> D[Supabase Auth]
    D --> E{¿Autenticado?}
    E -->|No| F[Mostrar Error]
    F --> B
    E -->|Sí| G[Obtener Perfil de Usuario]
    G --> H{¿Qué Rol?}
    H -->|Administrador| I[Redirigir a /paneladmin]
    H -->|Técnico| J[Redirigir a /tecnico/diagnostico]
    I --> K[Panel Completo]
    J --> L[Formulario Diagnóstico]
```

## 4. Especificaciones Técnicas

### 4.1 Tecnologías

- **Frontend**: React 18 + Next.js + TypeScript
- **Backend**: Supabase (PostgreSQL + Auth)
- **Estilos**: Tailwind CSS
- **Estado**: React Context + Hooks personalizados

### 4.2 Estructura de Rutas

| Ruta | Acceso | Descripción |
|------|--------|-------------|
| `/login` | Público | Página de inicio de sesión |
| `/register` | Público | Registro de nuevos usuarios |
| `/paneladmin` | Solo Administrador | Panel completo de administración |
| `/paneladmin/documentacion` | Solo Administrador | Formulario de diagnóstico (admin) |
| `/paneladmin/usuarios` | Solo Administrador | Gestión de usuarios |
| `/tecnico/diagnostico` | Solo Técnico | Formulario de diagnóstico (técnico) |
| `/tecnico/historial` | Solo Técnico | Historial personal |
| `/` | Público | Página principal con redirección |

## 5. Modelo de Base de Datos

### 5.1 Diagrama de Entidades

```mermaid
erDiagram
    USERS ||--o{ PROFILES : has
    PROFILES ||--o{ DIAGNOSTICOS : creates
    PROFILES {
        uuid id PK
        uuid user_id FK
        string email
        string nombre_completo
        string rol
        timestamp created_at
        timestamp updated_at
    }
    USERS {
        uuid id PK
        string email
        timestamp created_at
    }
    DIAGNOSTICOS {
        uuid id PK
        uuid tecnico_id FK
        string numero_orden
        string cliente_nombre
        string equipo_tipo
        json estado_fisico
        string estado_pago
        timestamp created_at
    }
```

### 5.2 Definición de Tablas

**Tabla: profiles**
```sql
CREATE TABLE profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL,
    nombre_completo VARCHAR(255) NOT NULL,
    rol VARCHAR(20) NOT NULL CHECK (rol IN ('administrador', 'tecnico')),
    codigo_acceso VARCHAR(50),
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices
CREATE UNIQUE INDEX idx_profiles_user_id ON profiles(user_id);
CREATE INDEX idx_profiles_rol ON profiles(rol);
CREATE INDEX idx_profiles_email ON profiles(email);
```

**Tabla: diagnosticos**
```sql
CREATE TABLE diagnosticos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tecnico_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    numero_orden VARCHAR(50) NOT NULL,
    fecha_ingreso DATE NOT NULL,
    valor_ingreso DECIMAL(10,2),
    
    -- Datos del cliente
    cliente_nombre VARCHAR(255) NOT NULL,
    cliente_telefono VARCHAR(20),
    cliente_direccion TEXT,
    cliente_correo VARCHAR(255),
    
    -- Datos del equipo
    equipo_tipo VARCHAR(100) NOT NULL,
    equipo_referencia VARCHAR(100),
    equipo_serial VARCHAR(100),
    equipo_voltaje VARCHAR(20),
    fecha_compra DATE,
    fecha_ultimo_mantenimiento DATE,
    uso_equipo TEXT,
    
    -- Estado físico (JSON)
    estado_fisico JSONB,
    
    -- Estado de pago
    estado_pago VARCHAR(20) CHECK (estado_pago IN ('debe', 'pagado')),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices
CREATE INDEX idx_diagnosticos_tecnico_id ON diagnosticos(tecnico_id);
CREATE INDEX idx_diagnosticos_numero_orden ON diagnosticos(numero_orden);
CREATE INDEX idx_diagnosticos_created_at ON diagnosticos(created_at DESC);
```

### 5.3 Políticas de Seguridad (RLS)

```sql
-- Habilitar RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE diagnosticos ENABLE ROW LEVEL SECURITY;

-- Políticas para profiles
CREATE POLICY "Usuarios pueden ver su propio perfil" ON profiles
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Administradores pueden ver todos los perfiles" ON profiles
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE user_id = auth.uid() AND rol = 'administrador'
        )
    );

-- Políticas para diagnosticos
CREATE POLICY "Técnicos pueden ver sus propios diagnósticos" ON diagnosticos
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE user_id = auth.uid() AND id = diagnosticos.tecnico_id
        )
    );

CREATE POLICY "Administradores pueden ver todos los diagnósticos" ON diagnosticos
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE user_id = auth.uid() AND rol = 'administrador'
        )
    );

CREATE POLICY "Usuarios autenticados pueden insertar diagnósticos" ON diagnosticos
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');
```

## 6. Componentes de Autenticación

### 6.1 Context de Autenticación

**Archivo: `src/contexts/AuthContext.tsx`**

```typescript
interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, userData: SignUpData) => Promise<void>;
  signOut: () => Promise<void>;
  isAdmin: boolean;
  isTecnico: boolean;
}

interface UserProfile {
  id: string;
  user_id: string;
  email: string;
  nombre_completo: string;
  rol: 'administrador' | 'tecnico';
  activo: boolean;
}
```

### 6.2 Hook de Autenticación

**Archivo: `src/hooks/useAuth.ts`**

```typescript
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return context;
};

export const useRequireAuth = (requiredRole?: 'administrador' | 'tecnico') => {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  
  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push('/login');
      } else if (requiredRole && profile?.rol !== requiredRole) {
        router.push('/unauthorized');
      }
    }
  }, [user, profile, loading, requiredRole, router]);
  
  return { user, profile, loading };
};
```

### 6.3 Middleware de Protección de Rutas

**Archivo: `src/middleware.ts`**

```typescript
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });
  
  const { data: { session } } = await supabase.auth.getSession();
  
  // Rutas protegidas
  const adminRoutes = ['/paneladmin'];
  const tecnicoRoutes = ['/tecnico'];
  const protectedRoutes = [...adminRoutes, ...tecnicoRoutes];
  
  const isProtectedRoute = protectedRoutes.some(route => 
    req.nextUrl.pathname.startsWith(route)
  );
  
  if (isProtectedRoute && !session) {
    return NextResponse.redirect(new URL('/login', req.url));
  }
  
  if (session) {
    // Obtener perfil del usuario
    const { data: profile } = await supabase
      .from('profiles')
      .select('rol')
      .eq('user_id', session.user.id)
      .single();
    
    // Verificar acceso por rol
    const isAdminRoute = adminRoutes.some(route => 
      req.nextUrl.pathname.startsWith(route)
    );
    const isTecnicoRoute = tecnicoRoutes.some(route => 
      req.nextUrl.pathname.startsWith(route)
    );
    
    if (isAdminRoute && profile?.rol !== 'administrador') {
      return NextResponse.redirect(new URL('/unauthorized', req.url));
    }
    
    if (isTecnicoRoute && profile?.rol !== 'tecnico') {
      return NextResponse.redirect(new URL('/unauthorized', req.url));
    }
  }
  
  return res;
}

export const config = {
  matcher: ['/paneladmin/:path*', '/tecnico/:path*']
};
```

## 7. Interfaces de Usuario

### 7.1 Página de Login

**Características:**
- Formulario de email y contraseña
- Validación en tiempo real
- Manejo de errores
- Redirección automática según rol
- Opción de registro

### 7.2 Panel de Administrador

**Navegación completa:**
- Dashboard principal
- Gestión de usuarios
- Formulario de documentación
- Reportes y estadísticas
- Configuración del sistema

### 7.3 Interfaz de Técnico

**Navegación limitada:**
- Formulario de diagnóstico
- Historial personal
- Perfil de usuario
- Cerrar sesión

## 8. Configuración de Supabase

### 8.1 Variables de Entorno

```env
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key
```

### 8.2 Cliente de Supabase

**Archivo: `src/lib/supabase.ts`**

```typescript
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

export const createClient = () => createClientComponentClient();

export const createServerClient = () => 
  createServerComponentClient({ cookies });
```

## 9. Flujo de Implementación

### 9.1 Fase 1: Configuración Base
1. Configurar proyecto Supabase
2. Crear tablas y políticas RLS
3. Configurar variables de entorno
4. Instalar dependencias de Supabase

### 9.2 Fase 2: Autenticación
1. Implementar AuthContext
2. Crear hooks de autenticación
3. Desarrollar páginas de login/registro
4. Configurar middleware de rutas

### 9.3 Fase 3: Interfaces por Rol
1. Adaptar panel de administrador existente
2. Crear interfaz limitada para técnicos
3. Implementar navegación condicional
4. Configurar redirecciones automáticas

### 9.4 Fase 4: Testing y Optimización
1. Pruebas de autenticación
2. Verificación de control de acceso
3. Testing de interfaces por rol
4. Optimización de rendimiento

## 10. Consideraciones de Seguridad

### 10.1 Mejores Prácticas
- Usar Row Level Security (RLS) en todas las tablas
- Validar roles tanto en frontend como backend
- Implementar timeouts de sesión
- Usar HTTPS en producción
- Validar datos de entrada

### 10.2 Manejo de Errores
- Mensajes de error informativos pero seguros
- Logging de intentos de acceso no autorizado
- Manejo graceful de errores de red
- Fallbacks para estados de carga

## 11. Monitoreo y Mantenimiento

### 11.1 Métricas a Monitorear
- Intentos de login exitosos/fallidos
- Tiempo de respuesta de autenticación
- Uso por tipo de rol
- Errores de autorización

### 11.2 Mantenimiento Regular
- Revisión de políticas RLS
- Actualización de dependencias
- Backup de datos de usuarios
- Auditoría de accesos

Este sistema proporcionará una base sólida y segura para la autenticación con roles diferenciados en TeamServiceCosta, garantizando que cada tipo de usuario tenga acceso únicamente a las funcionalidades que le corresponden.