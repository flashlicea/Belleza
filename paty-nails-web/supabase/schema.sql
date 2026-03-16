-- Database Schema for Paty Nails Client Management

-- Clients Table
-- Stores information about the salon's clients
CREATE TABLE IF NOT EXISTS clientes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    nombre TEXT NOT NULL,
    telefono TEXT,
    email TEXT,
    servicio_preferido TEXT,
    notas TEXT,
    estado TEXT DEFAULT 'Activo' -- Activo, Inactivo, VIP
);

-- Appointments Table
-- Stores scheduling information linked to clients
CREATE TABLE IF NOT EXISTS citas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    cliente_id UUID REFERENCES clientes(id) ON DELETE CASCADE,
    fecha DATE NOT NULL,
    hora TIME NOT NULL,
    servicio TEXT NOT NULL,
    tecnico TEXT,
    notas TEXT,
    estado TEXT DEFAULT 'Confirmada' -- Pendiente, Confirmada, Cancelada, Completada
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_clientes_nombre ON clientes(nombre);
CREATE INDEX IF NOT EXISTS idx_citas_fecha ON citas(fecha);
CREATE INDEX IF NOT EXISTS idx_citas_cliente_id ON citas(cliente_id);
