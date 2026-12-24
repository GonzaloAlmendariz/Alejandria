import type { EstadoIpad } from "./almacen";

export type Paso = { id: "tailscale-mac" | "cuenta" | "permiso" | "tailscale-ipad" | "abrir" | "icono"; titulo: string; dice: string; hecho: boolean };

/** Página de Tailscale en el App Store. */
export const TIENDA = "https://apps.apple.com/app/tailscale/id1470499037";

/** Los pasos para usar la app en el iPad. Cada uno se da por hecho solo cuando la Mac lo comprueba. */
export function pasos(e: EstadoIpad): Paso[] {
  const entro = Boolean(e.visto);
  return [
    { id: "tailscale-mac", titulo: "Tailscale en la Mac", dice: "Crea una red privada entre la Mac y el iPad. Es gratuito, y la app no se publica en internet.", hecho: Boolean(e.hay) },
    { id: "cuenta", titulo: "Cuenta de Tailscale en la Mac", dice: e.motivo || "Abre Tailscale y entra con tu cuenta.", hecho: Boolean(e.hay && e.conectado) },
    { id: "permiso", titulo: "Permiso de conexión segura", dice: "La primera vez, Tailscale pide un permiso en tu navegador. El nombre de esta Mac queda en un registro público de certificados. Para usar otro nombre, cámbialo antes en Tailscale.", hecho: Boolean(e.activo && !e.problema) },
    { id: "tailscale-ipad", titulo: "Tailscale en el iPad", dice: 'Escanea este código con la cámara del iPad para instalarlo. Entra con la misma cuenta y acepta agregar la VPN. Después toca tu foto de perfil y activa "VPN On Demand", para que se conecte solo al abrir Alejandría.', hecho: Boolean(e.ipadEnRed || entro) },
    { id: "abrir", titulo: "Alejandría en el iPad", dice: "Con Tailscale conectado, escanea este código con la cámara del iPad. Cuando se abra en Safari, toca Compartir y elige \"Agregar a inicio\".", hecho: entro },
    { id: "icono", titulo: "Primera copia", dice: "Abre Alejandría desde su ícono en el iPad y déjala abierta. En sus Ajustes aparece cuándo queda lista para usarse sin internet.", hecho: Boolean(e.visto?.icono) },
  ];
}

/** El paso que toca, contado desde 0, o -1 si están todos. */
export const pasoActual = (p: Paso[]) => p.findIndex((x) => !x.hecho);
