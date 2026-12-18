import { Encabezado, Pie } from "@quisoft/ui";
import { obtenerMenu } from "@/lib/api";

const NOMBRE = "Quisoft One";

/** Encabezado y pie con los menús que se administran en el panel. */
export default async function Marco({ children }: { children: React.ReactNode }) {
  const [principal, llamado, pie] = await Promise.all([
    obtenerMenu("principal"),
    obtenerMenu("llamado"),
    obtenerMenu("pie"),
  ]);

  return (
    <>
      <a href="#contenido" className="solo-lectores">
        Saltar al contenido
      </a>
      <Encabezado
        nombre={NOMBRE}
        logo={{ src: "/marca/isotipo-plano-oscuro-128.png", ancho: 32, alto: 32 }}
        menu={principal}
        llamado={llamado[0]}
      />
      <main id="contenido">{children}</main>
      <Pie
        nombre={NOMBRE}
        logo={{ src: "/marca/isotipo-plano-oscuro-64.png", ancho: 28, alto: 28 }}
        descripcion="Software a la medida para empresas dominicanas. Cada sistema deja constancia de lo que pasa."
        enlaces={pie}
        nota="Santo Domingo, República Dominicana."
      />
    </>
  );
}
