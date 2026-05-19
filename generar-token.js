import crypto from 'crypto';

// ==========================================
// SCRIPT PARA GENERAR TU TOKEN DE CONTACTO
// ==========================================

// 1. Reemplaza esto por tu secreto real de Cloudflare (JWT_SECRET)
const JWT_SECRET = '12qwaszxL'; 

// 2. Reemplaza esto por el correo donde quieres recibir los mensajes
const CORREO_DESTINO = 'nicolas0645@gmail.com'; 

// --- No necesitas tocar nada de aquí hacia abajo ---

function generateJWT(secret, payload) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
  
  const signature = crypto
    .createHmac('sha256', secret)
    .update(`${header}.${payloadB64}`)
    .digest('base64url');
    
  return `${header}.${payloadB64}.${signature}`;
}

const payload = {
  destino: CORREO_DESTINO,
  iat: Math.floor(Date.now() / 1000)
};

const token = generateJWT(JWT_SECRET, payload);

console.log('\n✅ TU TOKEN HA SIDO GENERADO CON ÉXITO:\n');
console.log(token);
console.log('\n👉 Copia este token y pégalo en tu archivo .env.local como VITE_CONTACT_TOKEN=el_token_aqui\n');
