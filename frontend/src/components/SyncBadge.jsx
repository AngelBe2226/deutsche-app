import { useEffect, useState } from "react";
import { getSync, onSync } from "../api";
import { IconAlert, IconCloudOff, IconCloudUp } from "./Icons";

// Indicador de guardado en la barra superior. Invisible mientras todo va bien;
// aparece solo si no hay conexión, si quedan cambios por subir o si falló un
// guardado. Así nadie cree que su progreso se ha guardado cuando no es así.
export default function SyncBadge() {
  const [s, setS] = useState(getSync);
  useEffect(() => onSync(setS), []);

  let icon, text, title;
  if (!s.online) {
    icon = <IconCloudOff size={15} />;
    text = s.pending ? `Sin conexión · ${s.pending} por subir` : "Sin conexión";
    title = "Tu progreso se guarda en este dispositivo y se sube solo al volver la conexión.";
  } else if (s.pending) {
    icon = <IconCloudUp size={15} />;
    text = `Subiendo ${s.pending} cambio${s.pending > 1 ? "s" : ""}…`;
    title = "Hay cambios guardados en este dispositivo que aún no han llegado a tu cuenta.";
  } else if (s.failed) {
    icon = <IconAlert size={15} />;
    text = "No se pudo guardar";
    title = "El último cambio no se ha guardado. Revisa la conexión y vuelve a intentarlo.";
  } else {
    return null;
  }
  return (
    <span className={"sync-badge" + (s.failed && s.online && !s.pending ? " is-error" : "")} role="status" title={title}>
      {icon}
      <span className="sync-badge-text">{text}</span>
    </span>
  );
}
