// src/app/layanan/infrastruktur/pasang-pagar-panel/page.js
import PasangPagarPanel from "../../../../components/PasangPagarPanel";
import { createPageMetadata } from "../../../../lib/metadata";

export const metadata = createPageMetadata({
  path: "/layanan/infrastruktur/pasang-pagar-panel",
  title: "Pasang Pagar Panel",
  description:
    "Jasa Pasang Pagar Panel beton precast untuk lahan, pabrik, dan kawasan industri. Kokoh, rapi, dan hemat waktu pemasangan.",
  image: "/proyek/proyek-5.webp",
});

export default function PasangPagarPanelPage() {
  return <PasangPagarPanel />;
}