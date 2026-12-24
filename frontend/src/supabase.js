import { AuthClient } from "@supabase/auth-js";
import { PostgrestClient } from "@supabase/postgrest-js";

// Cliente de Supabase para la PWA (login + progreso por usuario).
// Solo existe si el build trae URL y clave pública; sin ellas la app sigue
// funcionando con el progreso en localStorage.
//
// Cliente ligero: la app solo usa `auth` y `from()`. En vez de
// @supabase/supabase-js (que arrastra realtime, storage y functions, ~90 KiB
// sin usar) se montan directamente sus dos piezas con la MISMA configuración
// que createClient: misma clave de sesión en localStorage (nadie pierde la
// sesión), mismas cabeceras y el token del usuario en cada consulta.
const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// ¿Se ha abierto la app desde el enlace de «¿Olvidaste la contraseña?»?
// Se lee antes de crear el cliente, que limpia la URL al recoger la sesión.
export const openedFromRecoveryLink =
  typeof window !== "undefined" &&
  /type=recovery/.test(window.location.hash + window.location.search);

function createLightClient(supabaseUrl, key) {
  const base = new URL(supabaseUrl.replace(/\/$/, "") + "/");
  const storageKey = `sb-${base.hostname.split(".")[0]}-auth-token`;
  const auth = new AuthClient({
    url: new URL("auth/v1", base).href,
    headers: { Authorization: `Bearer ${key}`, apikey: key },
    storageKey,
    autoRefreshToken: true,
    persistSession: true,
    // detectSessionInUrl: si alguien pulsa el botón del correo en vez de
    // escribir el código, la app recoge la sesión de la URL y entra.
    detectSessionInUrl: true,
    flowType: "implicit",
  });
  const fetchWithAuth = async (input, init = {}) => {
    const { data } = await auth.getSession();
    const headers = new Headers(init.headers);
    if (!headers.has("apikey")) headers.set("apikey", key);
    if (!headers.has("Authorization")) {
      headers.set("Authorization", `Bearer ${data.session?.access_token ?? key}`);
    }
    return fetch(input, { ...init, headers });
  };
  const rest = new PostgrestClient(new URL("rest/v1", base).href, {
    headers: {},
    schema: "public",
    fetch: fetchWithAuth,
  });
  return { auth, from: (table) => rest.from(table) };
}

export const supabase = url && anonKey ? createLightClient(url, anonKey) : null;
