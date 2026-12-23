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

export default function TerminosPage() {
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
            Términos y Condiciones de Uso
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

          <h2 style={sectionTitle}>1. Objeto y alcance</h2>
          <p style={paragraph}>
            <strong>1.1.</strong>{" "}Estos Términos y Condiciones (en adelante, &quot;los Términos&quot;) regulan el uso de la plataforma Andino Tickets, disponible en andinotickets.com (en adelante, &quot;la Plataforma&quot;), y la compra de entradas para eventos culturales publicados en ella.
          </p>
          <p style={paragraph}>
            <strong>1.2.</strong>{" "}Andino Tickets actúa como intermediario en la venta de entradas por cuenta y orden del organizador de cada evento (en adelante, &quot;el Organizador&quot;). No organiza, produce, administra ni financia los eventos publicados, no es empleador del personal del evento, no es titular del espacio donde se realiza y no responde por su desarrollo, contenido o seguridad.
          </p>
          <p style={paragraph}>
            <strong>1.3.</strong>{" "}La compra de una entrada implica la aceptación plena de estos Términos por parte de quien la realiza (en adelante, &quot;el Usuario&quot;).
          </p>

          <h2 style={sectionTitle}>2. Aceptación y cuenta</h2>
          <p style={paragraph}>
            <strong>2.1.</strong>{" "}El Usuario acepta estos Términos al utilizar la Plataforma y, en particular, al confirmar una compra. La aceptación se registra junto con la operación.
          </p>
          <p style={paragraph}>
            <strong>2.2.</strong>{" "}La creación de una Cuenta es opcional. Quien la cree debe proporcionar datos exactos, actuales y veraces, y es responsable de la confidencialidad de sus credenciales y de toda actividad realizada desde su Cuenta.
          </p>
          <p style={paragraph}>
            <strong>2.3.</strong>{" "}El Usuario puede solicitar la baja de su Cuenta por los canales de contacto publicados en la Plataforma.
          </p>

          <h2 style={sectionTitle}>3. Compra de entradas</h2>
          <p style={paragraph}>
            <strong>3.1.</strong>{" "}Cualquier persona puede comprar entradas en la Plataforma. Para crear una Cuenta se requiere tener 18 años cumplidos y capacidad legal para contratar.
          </p>
          <p style={paragraph}>
            <strong>3.2.</strong>{" "}Todos los datos consignados en la compra deben ser exactos, actuales y veraces, y corresponder a la persona que realiza la compra. Ningún Usuario puede consignar datos de otra persona para adquirir entradas.
          </p>
          <p style={paragraph}>
            <strong>3.3.</strong>{" "}Antes de confirmar, el Usuario debe revisar el detalle de su orden en pantalla. Confirmada la compra, no se admiten cambios ni devoluciones, salvo lo previsto en la cláusula 6.
          </p>
          <p style={paragraph}>
            <strong>3.4.</strong>{" "}La compra se completa solo cuando Andino Tickets recibe la autorización del proveedor de pagos. Si no la recibe, la orden se anula y no se emite la entrada.
          </p>
          <p style={paragraph}>
            <strong>3.5.</strong>{" "}La venta online cierra 30 minutos antes del inicio del evento, calculado sobre la hora local del lugar donde se realiza.
          </p>
          <p style={paragraph}>
            <strong>3.6.</strong>{" "}Las entradas no pueden revenderse ni usarse con fines comerciales o promocionales sin autorización previa y por escrito del Organizador o de Andino Tickets. La compra fuera de los canales habilitados expone al comprador a entradas falsas o adulteradas, y Andino Tickets no responde por esos casos.
          </p>

          <h2 style={sectionTitle}>4. Entrada digital y control de acceso</h2>
          <p style={paragraph}>
            <strong>4.1.</strong>{" "}La entrada se envía al correo declarado en la compra y contiene un código QR único y un código alfanumérico de acceso. Ambos representan la entrada para todos los efectos.
          </p>
          <p style={paragraph}>
            <strong>4.2.</strong>{" "}Para ingresar se debe exhibir el código QR o el código alfanumérico al Organizador o a quien éste designe para el control de acceso.
          </p>
          <p style={paragraph}>
            <strong>4.3.</strong>{" "}La entrada digital contiene el nombre y apellido del titular. El número de DNI podrá revisarse en puerta conforme la cláusula 9.2.
          </p>
          <p style={paragraph}>
            <strong>4.4.</strong>{" "}Una vez entregada, la entrada queda bajo responsabilidad exclusiva del Usuario. Andino Tickets no responde por robo, extravío ni daño de la entrada.
          </p>
          <p style={paragraph}>
            <strong>4.5.</strong>{" "}El ingreso fuera de horario se rige por lo que disponga el Organizador. Previo al ingreso puede haber registro conforme la Ley 26.370; quien se niegue queda expuesto a que se le niegue el acceso, sin reclamo contra Andino Tickets.
          </p>
          <p style={paragraph}>
            <strong>4.6.</strong>{" "}El recinto puede prohibir el ingreso con cámaras, grabadoras o filmadoras, y puede solicitar que se apague el teléfono celular. Esas decisiones corresponden al Organizador o al dueño del recinto.
          </p>

          <h2 style={sectionTitle}>5. Precio y pago</h2>
          <p style={paragraph}>
            <strong>5.1.</strong>{" "}El Usuario paga el valor nominal de la entrada más un cargo por servicio fijo del 5% a cargo del comprador, en una única transacción procesada por Mercado Pago con split de pagos.
          </p>
          <p style={paragraph}>
            <strong>5.2.</strong>{" "}Andino Tickets actúa por cuenta y orden del Organizador. El valor nominal corresponde al Organizador y el cargo por servicio a Andino Tickets.
          </p>
          <p style={paragraph}>
            <strong>5.3.</strong>{" "}El cargo por servicio se devuelve en los supuestos de la cláusula 6. Andino Tickets devuelve el cargo por servicio y el Organizador devuelve el valor nominal de la entrada: cada parte responde por su porción del importe abonado.
          </p>
          <p style={paragraph}>
            <strong>5.4.</strong>{" "}Andino Tickets puede modificar el cargo por servicio, informándolo en la Plataforma antes de que rija para nuevas compras.
          </p>

          <h2 style={sectionTitle}>6. Arrepentimiento, cancelación y reprogramación</h2>
          <p style={paragraph}>
            <strong>6.1. Derecho de arrepentimiento.</strong>{" "}El Usuario puede arrepentirse de la compra dentro de los 10 (diez) días corridos contados desde la recepción de la entrada, sin costo alguno y sin necesidad de expresar motivo, siempre que ejerza ese derecho hasta 72 (setenta y dos) horas antes del inicio del evento. Vencido ese plazo, o si el evento ya se realizó, no corresponde el reembolso por arrepentimiento, sin perjuicio de los supuestos de cancelación y reprogramación previstos en los puntos 6.2 y 6.3. Para ejercerlo debe comunicarse por los canales de contacto publicados en la Plataforma. El reembolso es del 100% del importe abonado, incluido el cargo por servicio.
          </p>
          <p style={paragraph}>
            <strong>6.2. Cancelación del evento.</strong>{" "}Si el Organizador cancela el evento, el Usuario tiene derecho al reembolso del 100% del importe abonado, incluido el cargo por servicio.
          </p>
          <p style={paragraph}>
            <strong>6.3. Reprogramación del evento.</strong>{" "}Si el evento se reprograma, el Usuario puede optar por conservar su entrada para la nueva fecha o solicitar el reembolso del 100% del importe abonado, incluido el cargo por servicio.
          </p>
          <p style={paragraph}>
            <strong>6.4. Gestión del reembolso.</strong>{" "}Andino Tickets gestiona el reembolso ante el Usuario, lo procesa por el mismo medio de pago utilizado en la compra y devuelve el cargo por servicio. El valor nominal de las entradas alcanzadas es responsabilidad del Organizador, que lo devuelve a Andino Tickets para su reintegro al Usuario.
          </p>
          <p style={paragraph}>
            <strong>6.5. Plazo de acreditación.</strong>{" "}El reembolso se acredita dentro de los 10 (diez) días hábiles siguientes a la solicitud, según los plazos del proveedor de pagos.
          </p>
          <p style={paragraph}>
            <strong>6.6. Entradas usadas.</strong>{" "}No corresponde reembolso cuando la entrada ya fue utilizada para ingresar al evento, salvo en los supuestos de cancelación o reprogramación previstos en los puntos 6.2 y 6.3.
          </p>

          <h2 style={sectionTitle}>7. Obligaciones de Andino Tickets y del Organizador</h2>
          <p style={paragraph}>
            <strong>7.1.</strong>{" "}Andino Tickets pone a disposición la Plataforma para la venta de entradas, procesa los pagos a través de Mercado Pago y emite la entrada digital. No organiza, produce ni administra los eventos publicados.
          </p>
          <p style={paragraph}>
            <strong>7.2.</strong>{" "}El Organizador es el único responsable por la realización del evento, por su contenido, por las condiciones de acceso y por el cumplimiento de las habilitaciones, permisos y seguros que correspondan.
          </p>
          <p style={paragraph}>
            <strong>7.3.</strong>{" "}El Organizador debe informar en la ficha del evento la fecha, el horario, el lugar, las condiciones de acceso y las políticas de ingreso, y mantener esa información actualizada. Es responsable por la exactitud de esos datos.
          </p>

          <h2 style={sectionTitle}>8. Responsabilidad</h2>
          <p style={paragraph}>
            <strong>8.1.</strong>{" "}Andino Tickets responde por el correcto funcionamiento de la Plataforma, por la emisión de la entrada y por el procesamiento del pago. No responde por los hechos del Organizador ni por lo que ocurra dentro del evento o en el recinto.
          </p>
          <p style={paragraph}>
            <strong>8.2.</strong>{" "}Andino Tickets no responde por daños personales o materiales sufridos por el Usuario durante el evento, ni por la pérdida de objetos, que son responsabilidad del Organizador o del titular del recinto según corresponda.
          </p>
          <p style={paragraph}>
            <strong>8.3.</strong>{" "}Andino Tickets no responde por la suspensión, interrupción o modificación del evento dispuesta por el Organizador o por la autoridad competente. Tampoco responde por interrupciones del servicio derivadas de fallas de internet, del proveedor de pagos, de fuerza mayor o de hechos de terceros ajenos a su control.
          </p>
          <p style={paragraph}>
            <strong>8.4.</strong>{" "}En ningún caso la responsabilidad de Andino Tickets frente al Usuario excederá el importe total abonado por la entrada afectada, incluido el cargo por servicio.
          </p>

          <h2 style={sectionTitle}>9. Protección de datos personales</h2>
          <p style={paragraph}>
            <strong>9.1.</strong>{" "}Andino Tickets trata los datos personales de los Usuarios conforme la Ley 25.326 de Protección de Datos Personales y la normativa complementaria.
          </p>
          <p style={paragraph}>
            <strong>9.2. Recolección de datos.</strong>{" "}Los datos se recolectan con la finalidad de gestionar la compra, emitir y validar la entrada, procesar el pago, atender consultas y reclamos, y cumplir obligaciones legales. Se recogen nombre y apellido, correo electrónico, teléfono, número de DNI, datos de la compra y del pago, e información técnica de uso de la Plataforma. No se utilizan para finalidades distintas sin consentimiento del titular. El número de DNI podrá ser revisado en el control de acceso, por el Organizador o el personal que éste designe en la puerta, solo ante una confusión razonable sobre la identidad del asistente, y el Organizador responde por ese personal. Se conserva por un máximo de 30 días corridos desde el fin del evento; cuando exista un reclamo o contracargo en trámite, se conserva hasta su resolución. No se incluye en el código QR de la entrada.
          </p>
          <p style={paragraph}>
            <strong>9.3.</strong>{" "}Andino Tickets adopta medidas técnicas y organizativas razonables para resguardar la seguridad de los datos y evitar su pérdida, alteración o acceso no autorizado.
          </p>
          <p style={paragraph}>
            <strong>9.4.</strong>{" "}Los datos pueden ser comunicados al Organizador del evento, al proveedor de pagos y a los prestadores tecnológicos que resulten necesarios para la operación, en todos los casos con la misma finalidad y bajo obligación de confidencialidad. Los administradores de Andino Tickets acceden a la misma información que los Organizadores.
          </p>
          <p style={paragraph}>
            <strong>9.5.</strong>{" "}El titular puede ejercer los derechos de acceso, rectificación, actualización y supresión previstos en la Ley 25.326 por los canales de contacto publicados en la Plataforma. La Agencia de Acceso a la Información Pública es el órgano de control.
          </p>
          <p style={paragraph}>
            <strong>9.6.</strong>{" "}Los datos se conservan mientras subsista la relación con el Usuario y por los plazos legales aplicables, y luego se eliminan. El número de DNI se rige por el plazo previsto en el punto 9.2.
          </p>

          <h2 style={sectionTitle}>10. Suspensión de cuenta</h2>
          <p style={paragraph}>
            <strong>10.1.</strong>{" "}Andino Tickets puede suspender o cancelar una Cuenta, sin previo aviso y sin derecho a indemnización, cuando detecte datos falsos o inexactos, uso de datos de terceros, reventa de entradas, intentos de fraude, uso de medios automatizados para adquirir entradas o cualquier incumplimiento de estos Términos.
          </p>
          <p style={paragraph}>
            <strong>10.2.</strong>{" "}La suspensión no afecta las entradas ya emitidas y válidas, salvo que hayan sido obtenidas mediante las conductas previstas en el punto 10.1, en cuyo caso pueden anularse y el importe abonado no se reintegra.
          </p>
          <p style={paragraph}>
            <strong>10.3.</strong>{" "}El Usuario puede solicitar la revisión de la medida por los canales de contacto publicados en la Plataforma.
          </p>

          <h2 style={sectionTitle}>11. Modificaciones de los Términos</h2>
          <p style={paragraph}>
            <strong>11.1.</strong>{" "}Andino Tickets puede modificar estos Términos en cualquier momento. Las modificaciones rigen desde su publicación en la Plataforma y se aplican a las compras realizadas con posterioridad.
          </p>
          <p style={paragraph}>
            <strong>11.2.</strong>{" "}Las compras ya realizadas se rigen por los Términos vigentes al momento de la compra, salvo que la modificación resulte más favorable al Usuario o que una norma de orden público disponga lo contrario.
          </p>
          <p style={paragraph}>
            <strong>11.3.</strong>{" "}Andino Tickets notificará las modificaciones relevantes por correo electrónico o mediante un aviso en la Plataforma con una antelación razonable.
          </p>

          <h2 style={sectionTitle}>12. Ley aplicable y jurisdicción</h2>
          <p style={paragraph}>
            <strong>12.1.</strong>{" "}Estos Términos se rigen por las leyes de la República Argentina.
          </p>
          <p style={paragraph}>
            <strong>12.2.</strong>{" "}Toda controversia se somete a los tribunales ordinarios competentes del domicilio del Usuario, conforme la normativa de defensa del consumidor.
          </p>
          <p style={paragraph}>
            <strong>12.3.</strong>{" "}El Usuario puede presentar reclamos ante la autoridad de aplicación en materia de defensa del consumidor o ante el organismo provincial que corresponda.
          </p>

          <h2 style={sectionTitle}>13. Atención al usuario y canales de contacto</h2>
          <p style={paragraph}>
            <strong>13.1.</strong>{" "}Andino Tickets pone a disposición de los Usuarios canales de atención para consultas, reclamos y ejercicio de derechos, publicados en la Plataforma y actualizados permanentemente.
          </p>
          <p style={paragraph}>
            <strong>13.2.</strong>{" "}El Usuario puede presentar reclamos vinculados a la compra, al pago, a la entrada digital o al ejercicio del derecho de arrepentimiento por esos canales. Andino Tickets acusará recibo y responderá dentro de los 10 (diez) días hábiles siguientes.
          </p>
          <p style={paragraph}>
            <strong>13.3.</strong>{" "}Los reclamos vinculados a la realización del evento, sus condiciones, su contenido o el acceso al recinto deben dirigirse al Organizador. Andino Tickets puede intervenir como intermediario para facilitar la comunicación.
          </p>
          <p style={paragraph}>
            <strong>13.4.</strong>{" "}El botón de arrepentimiento y el botón de baja de servicios están disponibles en la Plataforma conforme la normativa de defensa del consumidor.
          </p>

          <h2 style={sectionTitle}>14. Comunicaciones</h2>
          <p style={paragraph}>
            <strong>14.1.</strong>{" "}Andino Tickets constituye domicilio en el que se indica en la Plataforma y en la portada de estos Términos, donde serán válidas todas las notificaciones.
          </p>
          <p style={paragraph}>
            <strong>14.2.</strong>{" "}El Usuario debe declarar un correo electrónico válido al momento de la compra, que es el canal por el que Andino Tickets cursa todas las comunicaciones vinculadas a la operación.
          </p>
          <p style={paragraph}>
            <strong>14.3.</strong>{" "}El Usuario debe mantener actualizado su correo electrónico. Las comunicaciones enviadas al correo declarado se consideran válidamente notificadas.
          </p>

          <h2 style={sectionTitle}>15. Disposiciones finales</h2>
          <p style={paragraph}>
            <strong>15.1.</strong>{" "}Si alguna cláusula de estos Términos resultara nula o inaplicable, las restantes conservan plena vigencia.
          </p>
          <p style={paragraph}>
            <strong>15.2.</strong>{" "}La falta de ejercicio por parte de Andino Tickets de un derecho previsto en estos Términos no implica su renuncia.
          </p>
          <p style={paragraph}>
            <strong>15.3.</strong>{" "}Estos Términos, junto con la Política de Privacidad y las condiciones informadas en la ficha de cada evento, constituyen el acuerdo completo entre Andino Tickets y el Usuario respecto del uso de la Plataforma.
          </p>
          <p style={paragraph}>
            <strong>15.4.</strong>{" "}Estos Términos rigen desde su publicación en la Plataforma.
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
