# Arquitectura Técnica - Sistema de Autenticación TeamServiceCosta

## 1. Arquitectura del Sistema

```mermaid
graph TD
    A[Usuario Browser] --> B[React Frontend Application]
    B --> C[Supabase Auth SDK]
    C --> D[Supabase Service]
    B --> E[Next.js Middleware]
    E --> F[Route Protection]
    
    subgraph "Frontend Layer"
        B
        E
        G[Auth Context]
        H[Role-based Components]
        I[Protected Routes]
    end
    
    subgraph "Service Layer (Supabase)"
        D
        J[PostgreSQL Database]
        K[Auth Policies RLS]
        L[Real-time Subscriptions]
    end
    
    subgraph "Security Layer"
        F
        K
        M[JWT Tokens]
        N[Role Validation]
    end
```

## 2. Descripción de Tecnologías

* **Frontend**: React\@18 + Next.js\@15.5.3+ TypeScript + Tailwind CSS

* **Backend**: Supabase (PostgreSQL + Auth + Real-time)

* **Autenticación**: Supabase Auth con JWT

* **Estado**: React Context + Custom Hooks

* **Routing**: Next.js App Router con Middleware

* **Estilos**: Tailwind CSS\@4

## 3. Definición de Rutas

| Ruta                        | Propósito                                   | Acceso Requerido               |
| --------------------------- | ------------------------------------------- | ------------------------------ |
| `/`                         | Página principal con redirección automática | Público                        |
| `/login`                    | Página de inicio de sesión                  | Público (solo no autenticados) |
| `/register`                 | Página de registro de usuarios              | Público (solo no autenticados) |
| `/paneladmin`               | Dashboard principal del administrador       | Solo Administrador             |
| `/paneladmin/documentacion` | Formulario de diagnóstico (vista admin)     | Solo Administrador             |
| `/paneladmin/usuarios`      | Gestión de usuarios del sistema             | Solo Administrador             |
| `/paneladmin/reportes`      | Reportes y estadísticas                     | Solo Administrador             |
| `/tecnico/diagnostico`      | Formulario de diagnóstico (vista técnico)   | Solo Técnico                   |
| `/tecnico/historial`        | Historial personal de diagnósticos          | Solo Técnico                   |
| `/tecnico/perfil`           | Perfil del técnico                          | Solo Técnico                   |
| `/unauthorized`             | Página de acceso no autorizado              | Autenticado sin permisos       |

## 4. Definiciones de API

### 4.1 API de Autenticación

**Inicio de Sesión**

```typescript
POST /auth/v1/token?grant_type=password
```

Request:

| Param Name | Param Type | isRequired | Description            |
| ---------- | ---------- | ---------- | ---------------------- |
| email      | string     | true       | Email del usuario      |
| password   | string     | true       | Contraseña del usuario |

Response:

| Param Name     | Param Type | Description               |
| -------------- | ---------- | ------------------------- |
| access\_token  | string     | JWT token de acceso       |
| refresh\_token | string     | Token para renovar sesión |
| user           | object     | Datos básicos del usuario |

Ejemplo:

```json
{
  "email": "admin@teamservice.com",
  "password": "password123"
}
```

**Registro de Usuario**

```typescript
POST /auth/v1/signup
```

Request:

| Param Name | Param Type | isRequired | Description                  |
| ---------- | ---------- | ---------- | ---------------------------- |
| email      | string     | true       | Email del usuario            |
| password   | string     | true       | Contraseña del usuario       |
| data       | object     | true       | Datos adicionales del perfil |

Response:

| Param Name | Param Type | Description                                 |
| ---------- | ---------- | ------------------------------------------- |
| user       | object     | Usuario creado                              |
| session    | object     | Sesión inicial (si confirmación automática) |

### 4.2 API de Perfiles

**Obtener Perfil de Usuario**

```typescript
GET /rest/v1/profiles?user_id=eq.{user_id}
```

Response:

| Param Name       | Param Type | Description                             |
| ---------------- | ---------- | --------------------------------------- |
| id               | uuid       | ID único del perfil                     |
| user\_id         | uuid       | ID del usuario en auth.users            |
| email            | string     | Email del usuario                       |
| nombre\_completo | string     | Nombre completo                         |
| rol              | string     | Rol del usuario (administrador/tecnico) |
| activo           | boolean    | Estado del usuario                      |

**Crear Perfil de Usuario**

```typescript
POST /rest/v1/profiles
```

Request:

| Param Name       | Param Type | isRequired | Description                 |
| ---------------- | ---------- | ---------- | --------------------------- |
| user\_id         | uuid       | true       | ID del usuario              |
| email            | string     | true       | Email del usuario           |
| nombre\_completo | string     | true       | Nombre completo             |
| rol              | string     | true       | Rol (administrador/tecnico) |
| codigo\_acceso   | string     | false      | Código de acceso especial   |

### 4.3 API de Diagnósticos

**Crear Diagnóstico**

```typescript
POST /rest/v1/diagnosticos
```

Request:

| Param Name      | Param Type | isRequired | Description                     |
| --------------- | ---------- | ---------- | ------------------------------- |
| tecnico\_id     | uuid       | true       | ID del técnico que crea         |
| numero\_orden   | string     | true       | Número de orden                 |
| cliente\_nombre | string     | true       | Nombre del cliente              |
| equipo\_tipo    | string     | true       | Tipo de equipo                  |
| estado\_fisico  | object     | true       | Estado físico del equipo (JSON) |
| estado\_pago    | string     | true       | Estado de pago (debe/pagado)    |

**Obtener Diagnósticos**

```typescript
GET /rest/v1/diagnosticos
```

Query Parameters:

| Param Name  | Param Type | Description                                 |
| ----------- | ---------- | ------------------------------------------- |
| tecnico\_id | uuid       | Filtrar por técnico (opcional)              |
| order       | string     | Ordenamiento (created\_at.desc por defecto) |
| limit       | number     | Límite de resultados                        |

## 5. Arquitectura del Servidor

```mermaid
graph TD
    A[Next.js App Router] --> B[Middleware Layer]
    B --> C[Page Components]
    C --> D[Auth Context Provider]
    D --> E[Custom Hooks]
    E --> F[Supabase Client]
    F --> G[Supabase Backend]
    
    subgraph "Frontend Architecture"
        A
        B
        C
        D
        E
    end
    
    subgraph "State Management"
        D
        H[useAuth Hook]
        I[useRequireAuth Hook]
        J[Role-based Rendering]
    end
    
    subgraph "Route Protection"
        B
        K[Auth Middleware]
        L[Role Validation]
        M[Redirect Logic]
    end
    
    subgraph "Supabase Services"
        G
        N[Auth Service]
        O[Database Service]
        P[Real-time Service]
    end
```

## 6. Modelo de Datos

### 6.1 Definición del Modelo de Datos

```mermaid
erDiagram
    AUTH_USERS ||--|| PROFILES : has
    PROFILES ||--o{ DIAGNOSTICOS : creates
    PROFILES ||--o{ AUDIT_LOGS : generates
    
    AUTH_USERS {
        uuid id PK
        string email
        string encrypted_password
        timestamp email_confirmed_at
        timestamp created_at
        timestamp updated_at
    }
    
    PROFILES {
        uuid id PK
        uuid user_id FK
        string email
        string nombre_completo
        string rol
        string codigo_acceso
        boolean activo
        timestamp created_at
        timestamp updated_at
    }
    
    DIAGNOSTICOS {
        uuid id PK
        uuid tecnico_id FK
        string numero_orden
        date fecha_ingreso
        decimal valor_ingreso
        string cliente_nombre
        string cliente_telefono
        string cliente_direccion
        string cliente_correo
        string equipo_tipo
        string equipo_referencia
        string equipo_serial
        string equipo_voltaje
        date fecha_compra
        date fecha_ultimo_mantenimiento
        text uso_equipo
        jsonb estado_fisico
        string estado_pago
        timestamp created_at
        timestamp updated_at
    }
    
    AUDIT_LOGS {
        uuid id PK
        uuid user_id FK
        string action
        string table_name
        jsonb old_data
        jsonb new_data
        timestamp created_at
    }
```

### 6.2 Lenguaje de Definición de Datos (DDL)

**Tabla de Perfiles (profiles)**

```sql
-- Crear tabla de perfiles
CREATE TABLE profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
    email VARCHAR(255) NOT NULL,
    nombre_completo VARCHAR(255) NOT NULL,
    rol VARCHAR(20) NOT NULL CHECK (rol IN ('administrador', 'tecnico')),
    codigo_acceso VARCHAR(50),
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índices
CREATE UNIQUE INDEX idx_profiles_user_id ON profiles(user_id);
CREATE INDEX idx_profiles_rol ON profiles(rol);
CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_profiles_activo ON profiles(activo);

-- Función para actualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger para actualizar updated_at
CREATE TRIGGER update_profiles_updated_at 
    BEFORE UPDATE ON profiles 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
```

**Tabla de Diagnósticos (diagnosticos)**

```sql
-- Crear tabla de diagnósticos
CREATE TABLE diagnosticos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tecnico_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    numero_orden VARCHAR(50) NOT NULL,
    fecha_ingreso DATE NOT NULL DEFAULT CURRENT_DATE,
    valor_ingreso DECIMAL(12,2),
    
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
    estado_fisico JSONB NOT NULL DEFAULT '{}',
    
    -- Estado de pago
    estado_pago VARCHAR(20) NOT NULL DEFAULT 'debe' CHECK (estado_pago IN ('debe', 'pagado')),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índices
CREATE INDEX idx_diagnosticos_tecnico_id ON diagnosticos(tecnico_id);
CREATE UNIQUE INDEX idx_diagnosticos_numero_orden ON diagnosticos(numero_orden);
CREATE INDEX idx_diagnosticos_fecha_ingreso ON diagnosticos(fecha_ingreso DESC);
CREATE INDEX idx_diagnosticos_cliente_nombre ON diagnosticos(cliente_nombre);
CREATE INDEX idx_diagnosticos_estado_pago ON diagnosticos(estado_pago);
CREATE INDEX idx_diagnosticos_created_at ON diagnosticos(created_at DESC);

-- Trigger para actualizar updated_at
CREATE TRIGGER update_diagnosticos_updated_at 
    BEFORE UPDATE ON diagnosticos 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
```

**Tabla de Auditoría (audit\_logs)**

```sql
-- Crear tabla de auditoría
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    action VARCHAR(50) NOT NULL,
    table_name VARCHAR(100) NOT NULL,
    record_id UUID,
    old_data JSONB,
    new_data JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índices
CREATE INDEX idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_table_name ON audit_logs(table_name);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at DESC);
```

**Políticas de Seguridad (Row Level Security)**

```sql
-- Habilitar RLS en todas las tablas
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE diagnosticos ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Políticas para profiles
CREATE POLICY "Usuarios pueden ver su propio perfil" ON profiles
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Administradores pueden ver todos los perfiles" ON profiles
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE user_id = auth.uid() AND rol = 'administrador' AND activo = true
        )
    );

CREATE POLICY "Administradores pueden actualizar perfiles" ON profiles
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE user_id = auth.uid() AND rol = 'administrador' AND activo = true
        )
    );

CREATE POLICY "Usuarios pueden actualizar su propio perfil" ON profiles
    FOR UPDATE USING (auth.uid() = user_id);

-- Políticas para diagnosticos
CREATE POLICY "Técnicos pueden ver sus propios diagnósticos" ON diagnosticos
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE user_id = auth.uid() AND id = diagnosticos.tecnico_id AND activo = true
        )
    );

CREATE POLICY "Administradores pueden ver todos los diagnósticos" ON diagnosticos
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE user_id = auth.uid() AND rol = 'administrador' AND activo = true
        )
    );

CREATE POLICY "Usuarios autenticados pueden insertar diagnósticos" ON diagnosticos
    FOR INSERT WITH CHECK (
        auth.role() = 'authenticated' AND
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE user_id = auth.uid() AND activo = true
        )
    );

CREATE POLICY "Técnicos pueden actualizar sus propios diagnósticos" ON diagnosticos
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE user_id = auth.uid() AND id = diagnosticos.tecnico_id AND activo = true
        )
    );

-- Políticas para audit_logs
CREATE POLICY "Solo administradores pueden ver logs de auditoría" ON audit_logs
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE user_id = auth.uid() AND rol = 'administrador' AND activo = true
        )
    );

CREATE POLICY "Sistema puede insertar logs de auditoría" ON audit_logs
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');
```

**Datos Iniciales**

```sql
-- Insertar usuario administrador por defecto
-- Nota: Este usuario debe crearse primero en Supabase Auth
INSERT INTO profiles (user_id, email, nombre_completo, rol, codigo_acceso, activo)
VALUES (
    '00000000-0000-0000-0000-000000000000', -- Reemplazar con UUID real
    'admin@teamservice.com',
    'Administrador del Sistema',
    'administrador',
    'ADMIN2024',
    true
);

-- Función para crear perfil automáticamente después del registro
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (user_id, email, nombre_completo, rol)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'nombre_completo', 'Usuario'),
        COALESCE(NEW.raw_user_meta_data->>'rol', 'tecnico')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para crear perfil automáticamente
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

**Funciones Auxiliares**

```sql
-- Función para obtener el rol del usuario actual
CREATE OR REPLACE FUNCTION get_user_role()
RETURNS TEXT AS $$
BEGIN
    RETURN (
        SELECT rol 
        FROM profiles 
        WHERE user_id = auth.uid() AND activo = true
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Función para verificar si el usuario es administrador
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN get_user_role() = 'administrador';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Vista para estadísticas de diagnósticos
CREATE VIEW diagnosticos_stats AS
SELECT 
    COUNT(*) as total_diagnosticos,
    COUNT(CASE WHEN estado_pago = 'pagado' THEN 1 END) as pagados,
    COUNT(CASE WHEN estado_pago = 'debe' THEN 1 END) as pendientes,
    SUM(CASE WHEN estado_pago = 'pagado' THEN valor_ingreso ELSE 0 END) as total_ingresos,
    DATE_TRUNC('month', created_at) as mes
FROM diagnosticos
GROUP BY DATE_TRUNC('month', created_at)
ORDER BY mes DESC;
```

Esta arquitectura técnica proporciona una base sólida y escalable para el sistema de autenticación con roles diferenciados, garantizando seguridad, rendimiento y mantenibilidad del código.
