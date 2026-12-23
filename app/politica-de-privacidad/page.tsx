import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sectionTitle: React.CSSProperties = {
  fontSize: "var(--font-lg)",
  fontWeight: 700,
  color: "var(--text-primary)",
  margin: "2rem 0 0.75rem",
};

const paragraph: React.CSSProperties = {
  fontSize: "var(--font-sm)",
  color: "var(--text-secondary)",
  lineHeight: 1.7,
  marginBottom: "0.75rem",
};

// Datos del responsable y de publicación. Completar cuando estén disponibles;
// mientras un campo esté vacío, la página muestra "A completar".
const DATOS_LEGALES = {
  version: "1.1",
  fechaPublicacion: "",
  responsable: "", // Nombre y apellido o razón social (persona humana o jurídica)
  cuit: "",
  domicilioLegal: "",
  registroAAIP: "", // N.º de inscripción de la base de datos ante la AAIP
};

const valorOPendiente = (valor: string) => valor || "A completar";

export default function PoliticaPrivacidadPage() {
  return (
    <div>
      <Navbar />
      <main
        style={{
          minHeight: "calc(100vh - 16rem)",
          padding: "8rem 1rem 4rem",
          background:
            "radial-gradient(circle at top, rgba(92,255,157,0.10), transparent 32%), var(--bg-base)",
        }}
      >
        <article
          style={{
            width: "min(100%, 48rem)",
            margin: "0 auto",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "var(--font-xs)",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "var(--color-primary)",
              fontWeight: 800,
            }}
          >
            Legal
          </p>
          <h1
            style={{
              margin: "0.75rem 0 0.5rem",
              fontSize: "var(--font-2xl)",
              lineHeight: 1.1,
            }}
          >
            Política de Privacidad
          </h1>
          <p style={{ ...paragraph, color: "var(--text-disabled)" }}>
            Versión {DATOS_LEGALES.version} — Fecha de publicación:{" "}
            {valorOPendiente(DATOS_LEGALES.fechaPublicacion)}
          </p>

          <dl
            style={{
              margin: "1.5rem 0 0",
              padding: "1rem 1.25rem",
              border: "1px solid var(--border-color)",
              borderRadius: "var(--radius-md)",
              fontSize: "var(--font-sm)",
              color: "var(--text-secondary)",
              lineHeight: 1.7,
            }}
          >
            <div>
              <dt style={{ display: "inline", fontWeight: 700 }}>Responsable: </dt>
              <dd style={{ display: "inline", margin: 0 }}>
                {valorOPendiente(DATOS_LEGALES.responsable)}
              </dd>
            </div>
            <div>
              <dt style={{ display: "inline", fontWeight: 700 }}>CUIT: </dt>
              <dd style={{ display: "inline", margin: 0 }}>
                {valorOPendiente(DATOS_LEGALES.cuit)}
              </dd>
            </div>
            <div>
              <dt style={{ display: "inline", fontWeight: 700 }}>Domicilio legal: </dt>
              <dd style={{ display: "inline", margin: 0 }}>
                {valorOPendiente(DATOS_LEGALES.domicilioLegal)}
              </dd>
            </div>
            <div>
              <dt style={{ display: "inline", fontWeight: 700 }}>
                Registro de base de datos (AAIP):{" "}
              </dt>
              <dd style={{ display: "inline", margin: 0 }}>
                {valorOPendiente(DATOS_LEGALES.registroAAIP)}
              </dd>
            </div>
          </dl>

          <h2 style={sectionTitle}>1. Responsable del tratamiento</h2>
          <p style={paragraph}>
            Andino Tickets es responsable de las bases de datos personales que administra en la Plataforma. El Organizador de cada evento recibe los datos necesarios para el control de acceso y la comunicación operativa, y responde por el tratamiento que haga de ellos.
          </p>

          <h2 style={sectionTitle}>2. Recolección de datos</h2>
          <p style={paragraph}>
            Se recolectan nombre y apellido, correo electrónico, teléfono, número de DNI, datos de la compra y del pago, e información técnica de uso de la Plataforma. Los datos se recolectan para gestionar la compra, emitir y validar la entrada, procesar el pago, atender consultas y reclamos, y cumplir obligaciones legales. No se usan para finalidades distintas sin consentimiento del titular, y no se usan para marketing sin consentimiento previo. Los administradores de Andino Tickets acceden a la misma información que los Organizadores.
          </p>
          <p style={paragraph}>
            El número de DNI podrá ser revisado en el control de acceso, por el Organizador o el personal que éste designe en la puerta, solo ante una confusión razonable sobre la identidad del asistente, y el Organizador responde por ese personal. Se conserva por un máximo de 30 días corridos desde el fin del evento; cuando exista un reclamo o contracargo en trámite, se conserva hasta su resolución. No se incluye en el código QR de la entrada.
          </p>

          <h2 style={sectionTitle}>3. Comunicación de datos</h2>
          <p style={paragraph}>
            Los datos pueden comunicarse al Organizador, al proveedor de pagos y a los prestadores tecnológicos necesarios para la operación, con la misma finalidad y bajo obligación de confidencialidad. No se venden ni se ceden a terceros ajenos al evento. El Organizador solo puede usar los datos para el control de acceso y la comunicación operativa del evento, y responde por el tratamiento que haga de ellos. Los administradores de Andino Tickets acceden a la misma información que los Organizadores.
          </p>

          <h2 style={sectionTitle}>4. Seguridad</h2>
          <p style={paragraph}>
            Andino Tickets adopta medidas técnicas y organizativas razonables para evitar la pérdida, alteración o acceso no autorizado a los datos.
          </p>

          <h2 style={sectionTitle}>5. Plazos de conservación</h2>
          <p style={paragraph}>
            Los datos se conservan mientras subsista la relación con el Usuario y por los plazos legales aplicables, y luego se eliminan. Los datos vinculados a una solicitud de arrepentimiento, cancelación o reprogramación se conservan hasta la resolución del reembolso. El número de DNI se rige por el plazo específico del punto 2.
          </p>

          <h2 style={sectionTitle}>6. Derechos del titular</h2>
          <p style={paragraph}>
            El titular puede ejercer los derechos de acceso, rectificación, actualización y supresión por los canales de contacto publicados en la Plataforma. La Agencia de Acceso a la Información Pública es el órgano de control.
          </p>

          <h2 style={sectionTitle}>7. Cookies</h2>
          <p style={paragraph}>
            La Plataforma utiliza cookies para su funcionamiento. El Usuario puede gestionarlas desde la configuración de su navegador.
          </p>

          <h2 style={sectionTitle}>8. Menores de edad</h2>
          <p style={paragraph}>
            No se recolectan datos de menores de 18 años con fines de creación de Cuenta. Cuando un menor compra una entrada, los datos consignados son los del asistente y se tratan con la misma finalidad operativa.
          </p>

          <h2 style={sectionTitle}>9. Cambios a esta Política</h2>
          <p style={paragraph}>
            Las modificaciones a esta Política se publican en la Plataforma y rigen desde su publicación. Las modificaciones relevantes se notifican por correo electrónico o mediante un aviso en la Plataforma.
          </p>

          <h2 style={sectionTitle}>10. Contacto</h2>
          <p style={paragraph}>
            Los canales de atención y el domicilio de Andino Tickets se indican en la Plataforma y en la portada de este documento.
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
