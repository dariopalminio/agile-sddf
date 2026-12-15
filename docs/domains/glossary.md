# Glossary


**Bug** (Error): Representa un problema que hay que solucionar (Atlassian).

**Capability** (Capacidad): Una **capability** es una capacidad reconocible dentro de un dominio o un sobdominio, como gestionar pedidos. Los dominios extensos suelen dividirse en partes más pequeñas. Por ejemplo en ecommerce “pedidos” puede tener subdominios o capacidades (capabilitys) como la gestión de pedidos, gestión de carrito.

**Change**: Para OpenSpec  “Una unidad de trabajo, empaquetada como una carpeta [...] Un cambio contiene todo lo relacionado con ese trabajo: su propuesta, diseño, tareas y las modificaciones de especificaciones que introduce. Un cambio, una característica o corrección”.

**Domain** (Dominio):  Un dominio es un “bounded context”, agrupador conceptual de dominio, un límite dentro del cual un modelo está definido y es coherente, es un área funcional del producto, por ejemplo en un ecommerce: catálogo, pedidos, pagos, entregas. En seguros, el dominio comprende la administración de pólizas, la tramitación de siniestros, la gestión de clientes y la facturación. OpenSpec plantea un dominio como “una agrupación lógica para especificaciones, como auth/ y payments/. Usted elige dominios que coincidan con su forma de pensar sobre su sistema”.

**Epic** (Épica): Los epics representan objetivos amplios o grandes conjuntos de trabajo que se pueden dividir en historias, tareas y errores. (Attlassian)

**Feature** (Funcionalidad): Una **feature** describe un comportamiento dentro de una capacidad, como cancelar un pedido. En Gherkin, Feature es la palabra clave de nivel superior que describe una funcionalidad o característica del sistema y agrupa los escenarios (Scenario) que explican cómo debe comportarse. Es una unidad funcional independiente. Las Features definen el «qué», no el «cómo» y agrupa escenarios relacionados. Una misma feature puede haber evolucionado mediante varias historias de usuario.

**Living Spec** (Especificación dinámica): Una especificación dinámica mantiene actualizados los requisitos del producto y el historial de decisiones tanto para las personas como para los agentes de codificación de IA.

**Palabras clave de RFC 2119**: Los términos MUST, SHALL, SHOULD y MAY tienen un significado estandarizado sobre el grado de rigurosidad de un requisito. MUST y SHALL son absolutos. SHOULD es recomendable, aunque puede haber excepciones. MAY es opcional. El nombre proviene del documento de estándares de internet que los definió.

**Requirement** (Requisito): Un único comportamiento o regla que el sistema debe tener o cumplir, generalmente escrito con una palabra clave RFC 2119: "El sistema DEBE expirar las sesiones después de 30 minutos". Los requisitos indican el «qué», no el «cómo».

**Rule** (Regla): En Gherkin, la palabra clave **Rule** tiene como objetivo representar una regla de negocio que debe implementarse. Proporciona información adicional para una funcionalidad. **Rule** se utiliza para agrupar varios escenarios que pertenecen a esta regla de negocio. **Rule** debe contener uno o más escenarios que ilustren la regla en particular.

**Scenario** (Escenario): Un ejemplo concreto y verificable de un requisito en acción, generalmente en formato Dado/Cuando/Entonces. Está compuesta de pasos donde cada paso comienza con Given, When, Then, And, o But. Los escenarios hacen que un **Requirement** (requisito) o **Rule** (regla) sea verificable: se podría escribir una prueba automatizada a partir de uno. Los **escenarios** ilustran reglas, resultados y condiciones concretas.

**Spec**: Para Speckit un spec busca “Definir requisitos e historias de usuario” para lo que hay que “Concéntrese en el qué y el por qué (el comportamiento y los objetivos orientados al usuario)”. Para OpenSpec spec es “Un documento que describe cómo se comporta una parte de su sistema. [...] están organizadas por dominio y se componen de requisitos y escenarios. La especificación es la respuesta consensuada a `¿qué hace este software?`”.

**Spec-Anchored:** Mantener la especificación viva a lo largo del tiempo.

**Spec-as-Source:** Editar únicamente la especificación y nunca el código directamente.

**Spec-First:** Diseñar la especificación antes de programar.

**Story** (Historia): Story representa un requisito expresado desde la perspectiva del usuario (Atlassian). Es la abreviación de User Story.

**User Story** (Historia de usuario): “Una historia de usuario describe funcionalidad que será valiosa para un usuario o para el comprador de un sistema o software. Las historias de usuario se componen de tres aspectos:
Una descripción escrita de la historia, utilizada para la planificación y como recordatorio.
Conversaciones sobre la historia que sirven para detallar los pormenores.
Pruebas que comunican y documentan los detalles y que pueden usarse para determinar cuándo una historia está completa.” (Mike Cohn en su libro "User Stories Applied").

**Vertical Slicing** (Segmentación vertical): La segmentación vertical (o división vertical) consiste en dividir una épica o historia grande por características o funciones más pequeñas y verticales. Cada segmento ofrece una funcionalidad completa, desde la interfaz de usuario hasta el backend, lo que garantiza que proporcione valor de principio a fin y que "cada segmento pueda demostrarse como un flujo de usuario funcional" (Mike Cohn). Cuando se trata de historias ágiles, la segmentación vertical suele ser la mejor opción frente a la segmentación horizontal, que divide el trabajo por capas técnicas: "A better split cuts vertically" (Mike Cohn).
