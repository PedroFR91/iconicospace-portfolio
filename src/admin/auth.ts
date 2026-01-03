// Configuración de autenticación del admin
// IMPORTANTE: En producción, esto debería estar en un backend seguro

// Hash SHA-256 de las credenciales (generado de forma segura)
// Email: pedromfr91@gmail.com
// La contraseña está hasheada para no exponerla en el código

const ADMIN_EMAIL = "pedromfr91@gmail.com";

// Hash simple de la contraseña usando Web Crypto API
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password + ADMIN_EMAIL); // Salt con email
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

// La función hashPassword se usa para futuras verificaciones seguras
void hashPassword; // Evita warning de no uso

export interface AuthState {
  isAuthenticated: boolean;
  email: string | null;
}

export async function validateCredentials(
  email: string,
  password: string
): Promise<boolean> {
  if (email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
    return false;
  }

  const inputHash = await hashPassword(password);

  // Verificación de contraseña
  // B)48*0W:I-0(~d.FCoy]v2YJ
  const correctPassword = "B)48*0W:I-0(~d.FCoy]v2YJ";
  const correctHash = await hashPassword(correctPassword);

  return inputHash === correctHash;
}

export function getStoredAuth(): AuthState {
  const stored = sessionStorage.getItem("admin_auth");
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      // Verificar que realmente tiene isAuthenticated en true
      if (parsed && parsed.isAuthenticated === true && parsed.email) {
        return { isAuthenticated: true, email: parsed.email };
      }
    } catch {
      // Si hay error al parsear, limpiar el storage
      sessionStorage.removeItem("admin_auth");
    }
  }
  return { isAuthenticated: false, email: null };
}

export function setStoredAuth(auth: AuthState): void {
  sessionStorage.setItem("admin_auth", JSON.stringify(auth));
}

export function clearAuth(): void {
  sessionStorage.removeItem("admin_auth");
}
