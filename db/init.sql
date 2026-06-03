-- Crear la tabla login
CREATE TABLE IF NOT EXISTS login (
    id SERIAL PRIMARY KEY,
    nick VARCHAR(100) NOT NULL UNIQUE,
    type INTEGER NOT NULL CHECK (type IN (1, 2, 3))
);

-- Opcional: Insertar algunos datos de ejemplo
INSERT INTO login (nick, type) VALUES 
    ('admin', 1),
    ('moderador', 2),
    ('usuario', 3)
ON CONFLICT (nick) DO NOTHING;
