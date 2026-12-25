# Portafolio

[Mi página](https://tdm1010.github.io) · [LinkedIn](https://www.linkedin.com/in/tomas-diaz-mancilla/) · [Mi perfil de GitHub](https://github.com/tdm1010)

Veinticuatro proyectos en ocho áreas, tres por área. Los dibujos son generales: muestran cómo funciona cada solución, sin datos de ningún cliente.

- [Agentes de IA](#agentes-de-ia): Plataforma multiagente en AWS · Agente Lakehouse Analyst · Agente de observabilidad de pipelines
- [RAG](#rag): Asistente bíblico Moré AI · Agente de salud en WhatsApp · RAG para documentos complejos
- [Arquitectura](#arquitectura): Arquitectura de datos para biofarma · Assessment de data lake para energía · Plataforma de ML para imágenes de virus
- [Ingeniería de datos](#ingeniería-de-datos): Pipeline de estudios clínicos USDM · Lakehouse de medidores inteligentes · Lakehouse financiero global
- [Ciencia de datos](#ciencia-de-datos): Scoring de crédito en tiempo real · Evaluación de LLM para IA de voz · Pronósticos para el mercado eléctrico
- [Infraestructura](#infraestructura): Migración de analítica a Databricks · Orquestador de MLOps en Databricks · CI/CD para Databricks
- [Analítica y BI](#analítica-y-bi): Tableros de FinOps en AWS · Data lake de e-commerce · Plataforma de datos para farmacias
- [Seguridad y gobierno](#seguridad-y-gobierno): API de scoring con datos cifrados · Landing zone multicuenta en AWS · Gobierno de datos para una fintech

## Agentes de IA

IA que hace tareas completas, con reglas en código.

### Plataforma multiagente en AWS

*Especialistas que trabajan en equipo · 2026*

**El reto.** Una empresa de software quería que la IA ayudara a profesionales con trabajo detallado de documentos y números. Todavía no tenía agentes de IA.

**Qué hice**

- Diseñé la plataforma desde cero, como arquitecto líder y desarrollador principal.
- Repartí el trabajo: un agente principal habla con el usuario y cada especialista hace un tipo de tarea.
- Saqué las cuentas del modelo y las escribí en código.
- Agregué pruebas que frenan un cambio si rompe algo que ya funcionaba.

**Componentes**

- **Amazon Bedrock:** Los modelos de IA que leen, interpretan y escriben.
- **Agente principal:** Entiende lo que se pide y reparte las tareas.
- **Agentes especialistas:** Cada uno hace un solo tipo de trabajo.
- **Filas de trabajo:** Guardan cada tarea hasta que se termina.
- **Cálculo en código:** Hace las cuentas, siempre de la misma forma.
- **Kubernetes:** Corre los agentes y agrega más cuando hay más trabajo.

**El resultado.** Está en producción. Si algo falla, la tarea espera en la fila y no se pierde.

**Lo que aprendí.** Protege lo que ya funciona antes de agregar algo nuevo.

Hecho con: Amazon Bedrock · Kubernetes

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Una persona pide el trabajo"]
  p1["El agente principal conversa y reparte<br/>Amazon Bedrock"]
  p2["Filas, para que nada se pierda"]
  subgraph p3["Especialistas"]
    direction TB
    p3n0["La IA interpreta"]
    p3n1["El código hace las cuentas<br/>Kubernetes"]
  end
  p4["Una persona aprueba"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Por qué así.** La IA es buena para leer y mala para las cuentas. Por eso ella interpreta, el código calcula y una persona tiene la última palabra.

</details>

### Agente Lakehouse Analyst

*Pregúntale lo que sea a los datos de tu empresa · 2026*

**El reto.** Los equipos de negocio esperan días por un reporte para contestar una sola pregunta. Y cuando se conecta un chat a los datos de la empresa, aparece otro problema: quién puede ver qué.

**Qué hice**

- Lo diseñé y lo programé todo: el agente, los canales, los permisos y la infraestructura.
- Separé el agente de los canales. Cada canal tiene un adaptador que traduce sus mensajes, así WhatsApp entró sin tocar al agente.
- Puse los permisos en los datos, por empresa, por tabla y por columna. Si una pregunta necesita algo que no puedes ver, el agente lo dice antes de escribir la consulta.
- Resolví cómo saber quién pregunta: en Teams, con la cuenta del trabajo; en WhatsApp, solo con números registrados.
- Le di a cada canal su formato. En Teams ordenas una tabla y cambias de página sin volver a llamar a la IA.
- Hice que recuerde la conversación y que trabaje en segundo plano, para que una consulta larga no se corte.

**Componentes**

- **Adaptadores de canal:** Uno para Teams y otro para WhatsApp. Reciben, traducen y contestan.
- **Amazon Bedrock AgentCore:** Corre al agente, que convierte la pregunta en SQL y explica el resultado.
- **Microsoft Entra ID + Amazon Cognito:** Confirman quién pregunta y qué puesto tiene.
- **AWS Lake Formation:** Decide qué tablas y columnas puede ver cada puesto.
- **Amazon S3 + Apache Iceberg + Athena:** S3 guarda los datos en tablas Iceberg y Athena corre la consulta, sin un servidor que cuidar.
- **Amazon DynamoDB:** Recuerda la conversación y la última tabla.
- **Terraform:** Vuelve a instalar todo en la cuenta de otra empresa, en AWS y Azure.

**El resultado.** Ya contesta en Teams y en WhatsApp, con datos de ejemplo de tres tipos de empresa: comercio, farmacia y clínica. Está hecho para instalarse en la cuenta de cada empresa.

**Lo que aprendí.** Los permisos van en los datos, no en las instrucciones que le das a la IA.

Hecho con: Amazon Bedrock · Bedrock AgentCore · Amazon Athena · Apache Iceberg · AWS Lake Formation · Azure · Terraform

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph p0["Donde preguntas"]
    direction TB
    p0n0["Teams<br/>Azure"]
    p0n1["WhatsApp"]
  end
  p1["Cada canal tiene su traductor<br/>AWS Lambda"]
  p2["Confirma quién eres<br/>Entra ID + Cognito"]
  p3["El agente convierte la pregunta en SQL<br/>Bedrock AgentCore"]
  p4["Lo que tu puesto te deja ver<br/>Lake Formation"]
  p5["La consulta corre sobre los datos<br/>Athena + Iceberg"]
  p6["El resultado, con el formato de cada canal"]
  p0 --> p1 --> p2 --> p3 --> p4 --> p5 --> p6
```

**Por qué así.** El agente no sabe desde qué canal le preguntas, y no puede mostrar lo que tu puesto no permite, porque los permisos viven en los datos.

</details>

### Agente de observabilidad de pipelines

*De unas 2 horas a minutos · EY*

**El reto.** Cuando un proceso de datos fallaba, alguien tenía que revisar sus registros para saber por qué. Tomaba unas 2 horas.

**Qué hice**

- Lideré la prueba de concepto.
- Le dimos al agente los registros que cada proceso deja al correr.
- Le pedimos dos cosas: la causa, explicada, y el arreglo recomendado.

**Componentes**

- **Registros del proceso:** Qué hizo cada corrida y dónde se detuvo.
- **Amazon Bedrock:** El modelo de IA que lee los registros y razona la causa.
- **Diagnóstico:** La causa y el arreglo recomendado, en palabras sencillas.
- **Una persona:** Lee la recomendación y decide.

**El resultado.** En la prueba de concepto, un diagnóstico pasó de unas 2 horas a minutos.

Hecho con: Amazon Bedrock

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Un proceso de datos falla"]
  p1["El agente busca la causa<br/>Amazon Bedrock"]
  subgraph p2["Lo que entrega"]
    direction TB
    p2n0["La causa, explicada"]
    p2n1["El arreglo recomendado"]
  end
  p0 --> p1 --> p2
```

**Por qué así.** El agente explica y recomienda, pero una persona decide.

</details>

## RAG

IA que busca en las fuentes correctas antes de contestar.

### Asistente bíblico Moré AI

*Citas comparadas con el original · 2026*

**El reto.** Quería respuestas de IA en las que pudiera confiar al estudiar la Biblia: primero la Escritura, y con citas reales.

**Qué hice**

- Lo diseñé y lo construí, desde el primer boceto hasta la app.
- Separé la búsqueda en la Biblia de la búsqueda en la biblioteca.
- Hice un revisor que compara cada cita con el texto original.
- Reviso la calidad de cada libro antes de sumarlo a la biblioteca.

**100%** citas revisadas

**Componentes**

- **Claude:** Escribe la respuesta con lo que se encontró.
- **Búsqueda por significado:** Encuentra pasajes que hablan del tema, aunque usen otras palabras.
- **Búsqueda por palabra:** Encuentra la palabra o el nombre exacto.
- **Revisor de citas:** Compara cada cita con el original, en código.
- **App web y de celular:** Una sola app para el navegador, iPhone y Android.

**El resultado.** Ya funciona, por invitación, y cada cita se revisa antes de que la veas.

**Lo que aprendí.** El error caro no es el modelo de IA, es partir mal el texto.

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Tu pregunta"]
  subgraph p1["Dos búsquedas por separado"]
    direction TB
    p1n0["La Biblia, primero"]
    p1n1["Una biblioteca de cientos de libros"]
  end
  p2["La IA escribe la respuesta<br/>Claude"]
  p3["Un revisor compara cada cita con el original"]
  p4["La respuesta, con citas reales<br/>Web y celular"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Por qué así.** La Biblia y la biblioteca se buscan por separado, para que los libros nunca tapen a la Escritura.

</details>

### Agente de salud en WhatsApp

*De una duda a la farmacia más cercana · 2026*

**El reto.** Una cadena de farmacias quería orientar a sus clientes por WhatsApp sin el riesgo de dar un mal consejo.

**Qué hice**

- Construí un agente que contesta con documentos médicos, no de memoria.
- Lo conecté con el catálogo de productos y las sucursales.
- Escribí las reglas de seguridad en código, incluidas las alergias.
- Preparé 102 casos de prueba que revisan sus respuestas antes de cada cambio.

**102** casos de prueba · **21,000** productos · **1,000+** documentos médicos

**Componentes**

- **WhatsApp:** Donde pregunta el cliente.
- **Amazon Bedrock:** El modelo de IA que entiende la duda y escribe la respuesta.
- **Biblioteca médica:** Más de 1,000 documentos en los que busca por significado.
- **Catálogo de productos:** Más de 21,000 productos para consultar.
- **Reglas de seguridad en código:** Deciden qué no puede decir ni recomendar el agente.
- **Sucursales y mapa:** Mandan las más cercanas, con un enlace para llegar.

**El resultado.** Se probó en un piloto interno, sin pacientes reales.

**Lo que aprendí.** Las reglas críticas van en código. Cuando estaban solo en el prompt, el modelo se las saltó dos veces.

Hecho con: Amazon Bedrock · WhatsApp

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Una duda<br/>WhatsApp"]
  p1["Reglas de seguridad y alergias<br/>Escritas en código"]
  p2["El agente busca la respuesta<br/>Amazon Bedrock"]
  subgraph p3["Lo que consulta"]
    direction TB
    p3n0["1,000+ documentos médicos"]
    p3n1["21,000 productos"]
    p3n2["Las sucursales más cercanas"]
  end
  p4["Orientación y un mapa para llegar"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Por qué así.** Las reglas de seguridad están en código porque el modelo se las saltó dos veces cuando solo estaban en el prompt. 102 casos de prueba revisan sus respuestas antes de cada cambio.

</details>

### RAG para documentos complejos

*Con imágenes, tablas y formatos difíciles · EY*

**El reto.** Los documentos tenían imágenes, tablas y formatos difíciles de convertir en vectores. Un RAG tradicional, hecho para texto corrido, perdía buena parte de lo que decían.

**Qué hice**

- Construí la forma de leer cada formato, porque una lámina no se lee como una hoja de cálculo.
- Partí el contenido en párrafos y convertí cada uno en un vector: una lista de números que representa su significado.
- Uní la búsqueda con un modelo de IA que escribe la respuesta con lo que se encontró.

**Componentes**

- **Un lector por formato:** Para PDF, presentaciones, hojas de cálculo y páginas web.
- **Databricks:** Procesa los documentos y los deja listos.
- **Búsqueda vectorial:** Encuentra los párrafos más parecidos en significado a la pregunta.
- **LangChain:** Une la búsqueda con el modelo de IA.
- **Modelo de lenguaje:** Escribe la respuesta con esos párrafos.

**El resultado.** Respuestas que salen de los documentos de la propia empresa, incluso de los que un RAG tradicional no leía bien.

Hecho con: RAG · Databricks · LangChain

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph p0["Cada formato se lee a su manera"]
    direction TB
    p0n0["PDF"]
    p0n1["Presentaciones"]
    p0n2["Hojas de cálculo"]
    p0n3["Páginas web"]
  end
  p1["Se parte y se convierte en vectores<br/>Databricks"]
  p2["Encuentra los párrafos correctos<br/>Búsqueda vectorial"]
  p3["La IA escribe la respuesta con ellos<br/>LangChain"]
  p0 --> p1 --> p2 --> p3
```

**Por qué así.** Un RAG tradicional trata todo como texto corrido. Aquí cada formato se lee primero a su manera, porque las imágenes y las tablas también dicen algo.

</details>

## Arquitectura

Decidir cómo encajan las piezas antes de construir.

### Arquitectura de datos para biofarma

*Un equipo de 6 desarrolladores · EY*

**El reto.** Una biofarmacéutica de Estados Unidos necesita una sola arquitectura de datos con la que todo un equipo pueda construir, desde distintos países.

**Qué hice**

- Diseño la solución y ayudo a construirla.
- Guío a un equipo de 6 desarrolladores.
- Escribo cada decisión con su razón.
- Trabajo con colegas en EE. UU. e India.

**Componentes**

- **Diseño de la solución:** Qué piezas hay y cómo encajan.
- **Decisiones escritas:** Qué se eligió y por qué.
- **Equipo de desarrollo:** 6 personas que construyen con el mismo diseño.
- **Revisión:** Confirma que lo construido sigue el diseño.
- **AWS:** La nube donde corre la solución.

**El resultado.** Es mi puesto actual: un solo diseño guía el trabajo de 6 desarrolladores.

Hecho con: Data Architecture · AWS

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["El negocio explica lo que necesita"]
  p1["Diseño la solución<br/>Arquitectura de datos"]
  p2["Cada decisión se escribe, con su razón"]
  subgraph p3["El equipo construye"]
    direction TB
    p3n0["6 desarrolladores"]
    p3n1["Colegas en EE. UU. e India"]
  end
  p4["Reviso que siga el diseño<br/>AWS"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Por qué así.** Con las razones por escrito, todos construyen el mismo diseño, aunque estén en distintos países.

</details>

### Assessment de data lake para energía

*¿El diseño es correcto antes de invertir más? · 2026*

**El reto.** Una empresa de energía quería saber si el diseño de su data lake era correcto antes de invertir más.

**Qué hice**

- Revisé 14 áreas en 2 semanas, como arquitecto líder: cómo entran los datos, cómo se procesan, quién los ve, cómo se vigilan y cuánto cuestan.
- Recomendé guardar todo el historial en la capa limpia, porque las auditorías lo usan.
- Recomendé una sola herramienta para transformar los datos, en vez de tres.
- Calculé el costo de 3 escenarios, según cuánto crezcan los datos.
- Convertí las recomendaciones en un plan de 22 semanas, en el orden que conviene.

**14** áreas revisadas · **2** semanas · **3** escenarios de costo

**Componentes**

- **AWS DMS:** Copia los cambios de las bases de origen.
- **Amazon S3 + Apache Iceberg:** Guardan los datos en capas, con su historial.
- **dbt:** La única herramienta que transforma los datos.
- **AWS Step Functions:** Ordena los pasos y reintenta los que fallan.
- **AWS Lake Formation:** Decide quién ve cada tabla y columna.
- **Calculadora de costos:** Compara 3 escenarios antes de gastar.

**El resultado.** En 2 semanas la empresa tuvo el diseño, su costo y un plan de 22 semanas para decidir.

**Lo que aprendí.** Cuando cada decisión cita su fuente, los huecos salen a la luz.

Hecho con: AWS · Apache Iceberg · dbt · AWS Lake Formation

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Los cambios de las bases de origen<br/>AWS DMS"]
  subgraph p1["El data lake, en capas"]
    direction TB
    p1n0["Crudo<br/>Amazon S3"]
    p1n1["Limpio, con todo su historial<br/>Apache Iceberg"]
  end
  p2["Una sola herramienta para transformarlos, en vez de tres<br/>dbt"]
  p3["Quién puede ver cada tabla<br/>Lake Formation"]
  subgraph p4["Quién los usa"]
    direction TB
    p4n0["Auditorías"]
    p4n1["Análisis"]
  end
  p0 --> p1 --> p2 --> p3 --> p4
```

**Por qué así.** Las auditorías miran hacia atrás, por eso todo el historial se queda en los datos limpios. Y una herramienta se mantiene mejor que tres.

</details>

### Plataforma de ML para imágenes de virus

*Una farmacéutica global · EY*

**El reto.** Una farmacéutica global quería que la IA le ayudara a identificar virus en imágenes de laboratorio.

**Qué hice**

- Construí la base de la plataforma en AWS.
- La separé en tres partes: entrenamiento, análisis y resultados.
- Hice que cada parte corra por su cuenta, así una puede cambiar sin detener a las otras.

**Componentes**

- **Entrenamiento:** La IA aprende con imágenes de laboratorio, en Databricks.
- **Análisis:** Cada imagen nueva pasa por el modelo.
- **Resultados:** Muestran lo que encontró el modelo.
- **AWS:** Recibe las imágenes y une las tres partes.

**El resultado.** La empresa tiene una base modular: puede mejorar el modelo sin tocar lo demás.

Hecho con: AWS · Databricks

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Imágenes de laboratorio"]
  subgraph p1["Tres partes, cada una por su cuenta"]
    direction TB
    p1n0["Entrenar la IA<br/>Databricks"]
    p1n1["Analizar las imágenes<br/>AWS"]
    p1n2["Mostrar los resultados<br/>AWS"]
  end
  p2["Ayuda para identificar un virus"]
  p0 --> p1 --> p2
```

**Por qué así.** Cada parte corre por su cuenta, así una puede cambiar sin detener a las otras.

</details>

## Ingeniería de datos

Juntar los datos, limpiarlos y que se pueda confiar en ellos.

### Pipeline de estudios clínicos USDM

*De 3 a 6 minutos por estudio · EY*

**El reto.** Los documentos de un estudio clínico se tenían que volver a capturar para poder compartirlos.

**Qué hice**

- Construí todo el proceso, del documento a los datos.
- Usé como modelo el estándar oficial de la industria.
- Logré que funcione con estudios nuevos sin código nuevo.
- Si falta un dato, el proceso lo dice en lugar de inventarlo.

**Componentes**

- **Apache Airflow:** Corre cada paso en orden, por su cuenta.
- **CDISC USDM:** El estándar de la industria que describe un estudio clínico como datos.
- **Reglas de conversión:** Llevan cada parte del documento a su lugar en el estándar.
- **AWS:** La nube donde corre el proceso.

**El resultado.** Cada estudio tarda de 3 a 6 minutos y queda listo para compartirse.

Hecho con: CDISC USDM · Apache Airflow · AWS

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Documentos del estudio clínico"]
  p1["Un proceso corre solo, paso por paso<br/>Apache Airflow"]
  p2["Si falta algo, lo dice"]
  p3["Se convierten a un estándar<br/>CDISC USDM"]
  p4["Datos listos para compartir<br/>3 a 6 minutos"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Por qué así.** Todos los documentos se llevan al mismo estándar, por eso un estudio nuevo no necesita código nuevo.

</details>

### Lakehouse de medidores inteligentes

*Una empresa eléctrica de Estados Unidos · EY*

**El reto.** Los medidores inteligentes de los hogares mandan lecturas todo el día. Cuando los archivos llegaban a la nube, algunas reglas de negocio no agregaban bien los datos entre una capa y la siguiente, y procesarlos tardaba demasiado.

**Qué hice**

- Tomé los datos desde que los archivos planos llegaban a Amazon S3 hasta que quedaban listos para el negocio, todo en Databricks.
- Encontré las reglas de negocio que agregaban mal entre capas y las corregí.
- Estandaricé las funciones y agregaciones con window functions, que calculan sobre un grupo de lecturas sin perder el detalle.
- Cargué los datos con merge y upsert: lo que ya existe se actualiza y lo nuevo se agrega, sin duplicados.
- Diseñé los jobs, los clusters y su capacidad.
- Modelé las tablas de hechos y dimensiones, y revisé los datos en cada capa.

**Componentes**

- **Amazon S3:** La capa landing, a donde llegan los archivos planos.
- **Auto Loader:** Mete cada archivo nuevo a Databricks conforme llega.
- **Capas de agregación:** Van de la lectura cruda al número que usa el negocio.
- **Window functions:** Una sola forma de agrupar las lecturas en el tiempo.
- **Merge / upsert:** Actualiza y agrega sin duplicar.
- **Jobs y clusters:** Deciden qué corre, cuándo y con cuánta potencia.
- **Hechos y dimensiones:** Las tablas que analiza el negocio.

**El resultado.** Bajaron los tiempos de procesamiento, los números cuadran entre una capa y otra, y los procesos resisten mejor las caídas y las interrupciones.

Hecho con: Databricks · SQL · Delta Lake · AWS

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Llegan los archivos planos<br/>Amazon S3"]
  p1["Entra cada archivo nuevo<br/>Auto Loader"]
  subgraph p2["Capa por capa, en Databricks"]
    direction TB
    p2n0["Actualizar y agregar, sin duplicar<br/>Merge / upsert"]
    p2n1["Reglas de negocio y agregaciones<br/>Window functions"]
  end
  p3["Tablas de hechos y dimensiones<br/>SQL"]
  p4["Datos revisados, listos para el negocio"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Por qué así.** Todas las capas agregan con las mismas funciones, así un número significa lo mismo de la primera capa a la última.

</details>

### Lakehouse financiero global

*Plataforma nueva, los mismos números · 2025 – 2026*

**El reto.** Una empresa global de consumo pasaba a una plataforma nueva los datos de su planeación financiera. Cientos de procesos en varios mercados tenían que seguir dando los mismos resultados.

**Qué hice**

- Fui responsable de la conciliación de silver a gold, de los datos limpios a los listos para finanzas.
- Pasé procesos de Hive Metastore a Unity Catalog, el catálogo que controla quién usa cada tabla.
- Validé con una comparación A/B: el proceso de antes y el nuevo corren con los mismos datos hasta que los resultados son idénticos.
- Trabajé con un framework que lee los ajustes de cada mercado, así un proceso hace el trabajo de muchos hechos a la medida.
- Cubrí ventas, costo de ventas y gastos operativos.

**Componentes**

- **Azure Data Factory:** Arranca cada carga y le pasa sus ajustes.
- **Azure Databricks:** Procesa los datos de todos los mercados, en capas bronze, silver y gold.
- **Ajustes de cada mercado:** Le dicen al proceso qué pasos correr, sin código a la medida.
- **PySpark:** Transforma los datos y compara los dos resultados.
- **Unity Catalog:** Mantiene en orden las tablas y decide quién puede usarlas.

**El resultado.** Una plataforma nueva con números idénticos.

Hecho con: Azure Databricks · PySpark · Unity Catalog · Azure Data Factory

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Cada carga arranca sola<br/>Azure Data Factory"]
  p1["Un orquestador lee los ajustes de cada mercado<br/>Databricks"]
  subgraph p2["Dos capas"]
    direction TB
    p2n0["Datos limpios<br/>Silver"]
    p2n1["Listos para finanzas<br/>Gold"]
  end
  p3["Resultados de antes y de ahora, comparados<br/>Validación A/B"]
  p4["Números idénticos"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Por qué así.** Un solo juego de pasos lee los ajustes de cada mercado, así no hay código a la medida para cada uno.

</details>

## Ciencia de datos

Modelos que estiman, comparan y ayudan a decidir.

### Scoring de crédito en tiempo real

*Para quien no tiene historial · DataKnow*

**El reto.** A quien no tiene historial de crédito es difícil evaluarlo para un préstamo, porque no hay nada que consultar en el buró.

**Qué hice**

- Construimos una calificación de crédito que usa solo datos del celular y de telecomunicaciones.
- Hicimos que los datos lleguen, se preparen y entren al modelo en tiempo real.
- Conectamos el modelo para que califique a cada persona conforme llegan sus datos.
- Agregamos una cola para las solicitudes y monitoreo de todo el flujo.

**Componentes**

- **Amazon API Gateway + AWS KMS:** La entrada de cada solicitud, con los datos cifrados.
- **Amazon Kinesis:** Recibe los datos en el momento en que se mandan.
- **AWS Lambda + AWS Glue:** Preparan los datos para el modelo.
- **Amazon SageMaker:** Corre el modelo que calcula la calificación.
- **Amazon SQS:** Guarda cada solicitud en la fila hasta que se atiende.
- **Amazon DynamoDB:** Guarda lo que se tiene que consultar rápido.
- **Amazon CloudWatch:** Vigila que todo siga corriendo.

**El resultado.** Una calificación en tiempo real para personas sin historial de crédito.

Hecho con: Amazon Kinesis · AWS Lambda · Amazon SageMaker · AWS Glue

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Datos del celular"]
  p1["Una entrada con datos cifrados<br/>API Gateway + KMS"]
  p2["Llegan en tiempo real<br/>Amazon Kinesis"]
  p3["Se preparan<br/>Lambda + Glue"]
  p4["Un modelo los califica<br/>Amazon SageMaker"]
  p5["Una calificación de crédito"]
  p0 --> p1 --> p2 --> p3 --> p4 --> p5
```

**Por qué así.** Todo corre conforme llegan los datos, por eso la calificación sale en tiempo real.

</details>

### Evaluación de LLM para IA de voz

*Más barato y casi el doble de rápido · 2026*

**El reto.** Una empresa de IA de voz quería gastar menos en el modelo que revisa las conversaciones de su asistente, sin perder calidad.

**Qué hice**

- Diseñé la prueba y lideré al equipo.
- Hicimos una copia del motor real, para medir lo que pasaría de verdad.
- Quitamos el cambio automático a otro modelo cuando algo falla, así cada resultado es del modelo que se está midiendo.
- Probamos cinco modelos con 40 conversaciones y después los dos finalistas con 700 reales.
- También reportamos lo que el ganador hacía peor.

**−54%** costo · **7.8 s** en lugar de 13.9 · **700** conversaciones reales

**Componentes**

- **Copia del motor:** Repite el trabajo real sin tocar lo que está en uso.
- **Amazon Bedrock:** Da acceso a los cinco modelos que se compararon.
- **Conversaciones de prueba:** Las mismas para cada modelo, así la comparación es justa.
- **Tabla de resultados:** Costo, velocidad y calidad, lado a lado.

**El resultado.** El ganador costó 54 % menos y tardó 7.8 segundos en lugar de 13.9. A cambio, detectó menos errores, y se lo dijimos al cliente.

**Lo que aprendí.** Las pruebas chicas esconden diferencias grandes.

Hecho con: Amazon Bedrock

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Conversaciones reales"]
  p1["Una copia del motor real"]
  subgraph p2["Dos rondas"]
    direction TB
    p2n0["Cinco modelos, 40 conversaciones<br/>Amazon Bedrock"]
    p2n1["Dos finalistas, 700 conversaciones"]
  end
  p3["Costo, velocidad y calidad, lado a lado"]
  p4["Una decisión con números<br/>54 % más barato"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Por qué así.** La prueba corre sobre una copia del motor real: lo que se mide es lo que pasaría de verdad.

</details>

### Pronósticos para el mercado eléctrico

*Modelos para planear con tiempo · Bravos Energía*

**El reto.** Las empresas del mercado eléctrico de México necesitan planear con tiempo, y para eso tienen que estimar lo que sigue.

**Qué hice**

- Construí pronósticos de series de tiempo con regresores, que además usan datos externos que ayudan a explicar el resultado.
- Construí modelos estadísticos y econométricos para participantes del mercado.
- Automaticé tareas del sistema de información del mercado.
- Cuidé las bases de datos SQL que alimentan a los modelos.

**Componentes**

- **Series de tiempo con regresores:** Buscan patrones en el pasado, con ayuda de datos externos.
- **Modelos econométricos:** Miden cómo una cosa mueve a otra.
- **Python:** Corre los modelos y las tareas automáticas.
- **Bases de datos SQL:** Guardan los datos del mercado en orden y listos para usarse.

**El resultado.** Las empresas del mercado usaron los pronósticos para planear.

Hecho con: Python · SQL · Time Series Forecasting · Econometrics

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Los datos del mercado eléctrico"]
  p1["Bases de datos los ordenan<br/>SQL"]
  subgraph p2["Dos tipos de modelo"]
    direction TB
    p2n0["Pronósticos con datos externos<br/>Series de tiempo"]
    p2n1["Qué mueve al mercado<br/>Econometría"]
  end
  p3["Las empresas planean con tiempo"]
  p0 --> p1 --> p2 --> p3
```

**Por qué así.** Un modelo estima lo que sigue y el otro explica por qué. Para planear hacen falta los dos.

</details>

## Infraestructura

Donde corre todo, listo para crecer.

### Migración de analítica a Databricks

*De 4 semanas a 1 día · DataKnow*

**El reto.** El equipo de analítica avanzada corría su análisis en Python, en servidores Windows propios. Tardaba cuatro semanas.

**Qué hice**

- Pasé el proceso completo a Databricks, una plataforma de datos en la nube.
- Reescribí sus pasos de Python a PySpark, para que muchas máquinas trabajen a la vez.
- Cubrí todo el camino: carga, estadística, correlaciones, nuevas categorías y modelos de clasificación.
- Dejé el proceso más confiable y robusto que en los servidores.

**Componentes**

- **Databricks:** La plataforma en la nube donde ahora corre el análisis.
- **PySpark:** Reparte el trabajo entre muchas máquinas.
- **Carga y limpieza:** Deja listos los datos antes del análisis.
- **Estadística y correlaciones:** Encuentran qué se relaciona con qué.
- **Modelos de clasificación:** Ponen cada registro en su grupo.

**El resultado.** De cuatro semanas a un día.

Hecho con: Databricks · PySpark

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["El análisis corría en servidores Windows<br/>Python"]
  p1["Se pasó a la nube<br/>Databricks"]
  subgraph p2["Muchas máquinas a la vez"]
    direction TB
    p2n0["Preparan los datos<br/>PySpark"]
    p2n1["Calculan estadística y correlaciones"]
    p2n2["Corren los modelos de clasificación"]
  end
  p3["El análisis, listo<br/>1 día"]
  p0 --> p1 --> p2 --> p3
```

**Por qué así.** Un servidor hace el trabajo en fila. Muchas máquinas se lo reparten y lo hacen a la vez.

</details>

### Orquestador de MLOps en Databricks

*Meta: 2 meses en lugar de 6 a 9 · DataKnow*

**El reto.** Poner a trabajar un modelo de crédito nuevo tomaba de 6 a 9 meses, porque cada uno se construía y se certificaba desde cero.

**Qué hice**

- Participé en el diseño y el desarrollo del orquestador, una app dentro de Databricks que coordina todos los pasos.
- Hicimos que exporte los modelos de un ambiente a otro, siempre por el mismo camino.
- Hicimos que las predicciones corran solas cuando se actualizan las capas del lakehouse.
- La idea: certificar la app una vez y reutilizarla con cada modelo nuevo.

**Componentes**

- **Orquestador:** Decide qué corre y en qué orden.
- **MLflow:** Guarda cada versión de cada modelo.
- **Delta Lake:** Guarda los datos en capas. Cuando se actualizan, corren las predicciones.
- **Ambientes separados:** Permiten probar sin tocar lo que está en uso.
- **Databricks:** Donde viven los modelos y los datos.

**El resultado.** La meta: un modelo nuevo trabajando en 2 meses, en lugar de 6 a 9.

Hecho con: Databricks · MLOps · MLflow · Delta Lake

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Se actualizan las capas del lakehouse<br/>Delta Lake"]
  p1["Un orquestador se encarga<br/>Databricks"]
  subgraph p2["Lo que hace"]
    direction TB
    p2n0["Exporta los modelos entre ambientes<br/>MLflow"]
    p2n1["Corre las predicciones"]
  end
  p3["Un modelo nuevo trabajando antes"]
  p0 --> p1 --> p2 --> p3
```

**Por qué así.** La app se certifica una vez y se reutiliza, así cada modelo nuevo no empieza de cero.

</details>

### CI/CD para Databricks

*Los mismos pasos cada vez · DataKnow*

**El reto.** Cuando la infraestructura de una plataforma de datos se instala a mano, un paso olvidado la puede romper.

**Qué hice**

- Diseñé los pipelines junto con el equipo de DevSecOps, que cuida desarrollo, seguridad y operación.
- Pusimos la configuración de la plataforma en código.
- Usamos Jenkins y la línea de comandos de Databricks, así cada cambio se instala solo y con los mismos pasos.

**Componentes**

- **Configuración en código:** Deja ver qué cambió y quién lo cambió.
- **Jenkins:** Corre los pasos, uno tras otro.
- **Databricks CLI:** Aplica cada cambio en la plataforma.
- **Databricks:** La plataforma que recibe el cambio.

**El resultado.** Cada cambio sigue el mismo camino, sin pasos a mano.

Hecho con: CI/CD · Jenkins · Databricks

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Alguien necesita cambiar la plataforma"]
  p1["El cambio se escribe en código"]
  p2["Corren siempre los mismos pasos<br/>Jenkins"]
  p3["El cambio se aplica<br/>Databricks CLI"]
  p4["La plataforma, al día<br/>Databricks"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Por qué así.** Si nadie instala a mano, a nadie se le olvida un paso.

</details>

## Analítica y BI

Los números de hoy, en un solo lugar, para decidir.

### Tableros de FinOps en AWS

*Meta: ver el gasto en menos de un día · 2026*

**El reto.** Una empresa de software de logística se enteraba de su gasto en la nube 20 o 30 días después, cuando ya era tarde para actuar.

**Qué hice**

- Lideré el proyecto: la propuesta, el plan y el método.
- Partimos de los tableros abiertos de la propia AWS, en lugar de hacerlos desde cero.
- Diseñamos cómo juntar el gasto de 3 cuentas en un solo lugar.
- Decidí que ese lugar fuera una cuenta del propio cliente, así la solución es suya aunque cambie de proveedor.
- Lo ensayamos primero en un ambiente de prueba, con todo y permisos y costos.

**Componentes**

- **AWS Cost and Usage Report:** El detalle de lo que gasta cada servicio, recurso por recurso.
- **Amazon S3:** Reúne los reportes de todas las cuentas.
- **AWS Glue:** Ordena los reportes en tablas.
- **Amazon Athena:** Permite preguntar por el gasto con SQL.
- **Amazon QuickSight:** Lo muestra con los Cloud Intelligence Dashboards.

**El resultado.** La solución funcionó en un ambiente de prueba. La meta: ver el gasto en menos de 24 horas.

**Lo que aprendí.** Hay que ensayar en casa antes de pedirle accesos al cliente.

Hecho con: FinOps · AWS Glue · Amazon Athena · Amazon QuickSight

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Lo que gasta cada cuenta<br/>Reporte de costos de AWS"]
  p1["Todo llega a una cuenta del cliente<br/>Amazon S3"]
  p2["Se ordena en tablas<br/>AWS Glue"]
  p3["Se puede consultar<br/>Amazon Athena"]
  p4["Tableros para decidir<br/>Amazon QuickSight"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Por qué así.** La meta era ver el gasto en menos de un día, cuando todavía se puede hacer algo.

</details>

### Data lake de e-commerce

*De reportes a mano a una sola verdad · 2025 – 2026*

**El reto.** Una empresa de e-commerce B2B tenía sus datos en tres sistemas. Los reportes se armaban a mano y cada uno contaba algo distinto.

**Qué hice**

- Lideré el proyecto.
- Conectamos la app, su base de datos y el CRM, el sistema donde se atiende a los clientes.
- Ordenamos los datos en tres capas: crudos, limpios y listos para analizar.
- Conservamos los tableros que el equipo ya usaba.

**Componentes**

- **Amazon S3:** Guarda las tres capas de datos.
- **AWS Glue:** Carga y limpia los datos de forma automática.
- **Amazon Athena:** Consulta los datos sin montar un servidor.
- **Metabase:** Los tableros que el equipo ya conocía.

**El resultado.** Una sola versión de la verdad, que se carga sola.

Hecho con: Amazon S3 · AWS Glue · Athena · Metabase

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph p0["Tres sistemas"]
    direction TB
    p0n0["La app"]
    p0n1["Su base de datos"]
    p0n2["El CRM"]
  end
  p1["Se cargan solos<br/>AWS Glue"]
  subgraph p2["Tres capas"]
    direction TB
    p2n0["Crudo"]
    p2n1["Limpio"]
    p2n2["Listo"]
  end
  p3["Un solo lugar para consultar<br/>Athena"]
  p4["Los tableros que ya usaban<br/>Metabase"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Por qué así.** El equipo se quedó con sus tableros. Lo que cambió fue lo de abajo: una sola versión de la verdad.

</details>

### Plataforma de datos para farmacias

*El catálogo que consulta un agente de IA · 2026*

**El reto.** Los productos eran etiquetas cortas, como las de un ticket. No decían claro la sustancia, la marca ni si piden receta, y un agente de IA no puede adivinar eso.

**Qué hice**

- Guardo cada archivo original sin tocarlo, con un registro de dónde salió.
- Construí tres capas con dbt: crudo, limpio y listo para usar. Cada fila dice de qué archivo y de qué corrida viene.
- Crucé los productos con el registro sanitario oficial para saber la sustancia, la marca y si piden receta. Ante la duda, dice que con receta.
- Escribí una prueba que falla si entre el archivo original y la primera capa falta una sola fila.
- Publico el catálogo por versiones: el agente solo pasa a uno nuevo cuando está completo.
- Sumé el directorio de sucursales, con la ubicación de cada una en el mapa.

**21,000+** productos listos para consultar · **~15,000** registros sanitarios oficiales cruzados

**Componentes**

- **Amazon S3:** Guarda los archivos originales y todas las capas.
- **Registro sanitario oficial:** Fuente pública para saber qué es cada medicamento.
- **dbt:** Transforma los datos capa por capa y corre las pruebas.
- **Amazon Athena:** Hace las consultas sin un servidor siempre encendido.
- **Apache Iceberg:** Formato de tabla que guarda las versiones anteriores.
- **AWS Glue Data Catalog:** Dice qué tablas hay y qué contiene cada una.
- **Terraform:** La infraestructura, escrita en código.

**El resultado.** Quedaron más de 21,000 productos listos para consultar, y el agente de WhatsApp los usó en su piloto interno.

Hecho con: Amazon S3 · AWS Glue · Amazon Athena · dbt · Apache Iceberg · Terraform

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph p0["Dos fuentes"]
    direction TB
    p0n0["Los productos de la farmacia"]
    p0n1["El registro sanitario oficial"]
  end
  p1["El original, sin tocar<br/>Amazon S3"]
  subgraph p2["Tres capas"]
    direction TB
    p2n0["Crudo"]
    p2n1["Limpio y cruzado"]
    p2n2["Listo"]
  end
  p3["Pruebas antes de publicar<br/>dbt · Athena"]
  p4["El catálogo que consulta el agente<br/>WhatsApp"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Por qué así.** El agente lee una copia ya revisada de los productos, y solo cuando está completa. El sistema de la farmacia no se toca.

</details>

## Seguridad y gobierno

Que cada quien vea solo lo que le toca, y que quede registro.

### API de scoring con datos cifrados

*Datos de crédito cifrados desde que llegan · DataKnow*

**El reto.** Los datos de crédito son delicados: hay que usarlos para calcular una calificación sin dejarlos expuestos.

**Qué hice**

- Ayudé a construir los servicios que reciben los datos, calculan la calificación y la entregan.
- Recibimos los datos comprimidos y cifrados, así nadie puede leerlos sin la llave.
- Unimos la preparación de los datos y el modelo en el mismo flujo.
- Entregamos cada calificación por una API REST, una puerta que solo se abre con permiso.

**Componentes**

- **Amazon S3:** Recibe los archivos.
- **AWS KMS:** Guarda las llaves que cifran los datos.
- **AWS Glue + Databricks:** Preparan los datos para el modelo.
- **AWS Lambda:** Corre cada paso, sin servidores que cuidar.
- **Amazon DynamoDB:** Guarda lo que se tiene que consultar rápido.
- **Amazon API Gateway:** La puerta por la que cada cliente recibe la suya.

**El resultado.** Cada cliente recibe su calificación, y los datos llegan y se guardan cifrados.

Hecho con: AWS KMS · AWS Lambda · Amazon API Gateway · REST APIs

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Los datos llegan comprimidos y cifrados<br/>S3 + KMS"]
  p1["Se preparan<br/>AWS Glue"]
  p2["Se calcula la calificación<br/>AWS Lambda"]
  p3["Una sola puerta, solo con permiso<br/>API Gateway"]
  p4["Cada cliente recibe la suya"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Por qué así.** Los datos de crédito son delicados, por eso llegan y se guardan cifrados.

</details>

### Landing zone multicuenta en AWS

*Cuentas separadas, cada ajuste en código · 2026*

**El reto.** Cuando cada cuenta de nube se configura a mano, cada una queda distinta. Y un recurso sin etiqueta puede cobrar por meses sin que nadie sepa de quién es.

**Qué hice**

- Ayudé a construir una organización de AWS con cuentas separadas, donde cada ajuste es código.
- Quitamos las credenciales del usuario raíz: las cuentas nuevas nacen sin su contraseña ni sus llaves.
- Cada persona entra a una cuenta con un rol temporal, y solo si está en la lista.
- Construí la base de las cuentas de prueba, donde los recursos nuevos de los servicios principales reciben en segundos una etiqueta con quién los creó.
- Protegí las cuentas contra el borrado, porque un cambio que parecía inofensivo pudo reemplazar una completa.

**Componentes**

- **AWS Organizations:** Agrupa las cuentas y las mantiene separadas entre sí.
- **Terraform:** Escribe cada ajuste como código que se puede revisar.
- **Roles temporales:** Dan acceso solo a las personas de la lista, y se vence.
- **Amazon EventBridge + AWS Lambda:** Detectan cada recurso nuevo y lo etiquetan.
- **Cola y alarmas:** Si falla la etiqueta, el caso se guarda y sale un aviso.

**El resultado.** Ningún cambio se aplica sin revisión, y en las cuentas de prueba se sabe quién creó cada recurso. El sistema de etiquetas cuesta menos de un dólar al mes.

**Lo que aprendí.** Hay que proteger contra el borrado lo que duele perder.

Hecho con: AWS Organizations · Terraform · Amazon EventBridge · AWS Lambda

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Cada ajuste, escrito en código<br/>Terraform"]
  p1["Una organización, cuentas separadas<br/>AWS Organizations"]
  subgraph p2["Cómo nace cada cuenta"]
    direction TB
    p2n0["Usuario raíz sin credenciales"]
    p2n1["Accesos que se vencen"]
    p2n2["Protegida contra el borrado"]
  end
  p3["En las de prueba, cada recurso nuevo recibe su etiqueta<br/>EventBridge + Lambda"]
  p4["Si algo falla, sale un aviso"]
  p0 --> p1 --> p2 --> p3 --> p4
```

**Por qué así.** La etiqueta se pone cuando nace el recurso. Buscar a su dueño meses después es más lento y más caro.

</details>

### Gobierno de datos para una fintech

*Datos de préstamos que revisan su calidad · 2025 – 2026*

**El reto.** Una fintech de préstamos tenía un data lake, pero nada que le avisara si sus datos estaban completos y correctos.

**Qué hice**

- Lideré el proyecto.
- Hicimos un catálogo de cada tabla.
- Agregamos un aviso automático cuando cambia la estructura de los datos.
- Escribimos reglas de calidad que corren solas y dejan un registro que se puede auditar.
- Separamos cargar, revisar y usar los datos, así un problema se detiene antes de llegar al negocio.
- Diseñé la siguiente fase, para que los equipos de negocio encontraran los datos por su cuenta.

**Componentes**

- **AWS Glue Data Catalog:** Dice qué tablas hay y qué tiene cada una.
- **AWS Glue Data Quality:** Corre las reglas de calidad en cada carga.
- **Detector de cambios:** Avisa cuando una tabla llega con otra forma.
- **Registro para auditoría:** Guarda qué se revisó y qué salió.
- **Pulumi:** Deja la infraestructura en código, para volver a armarla igual.

**El resultado.** Los datos se revisan solos y cada revisión deja un registro que se puede auditar.

**Lo que aprendí.** Los datos buenos no bastan si el negocio no los encuentra.

Hecho con: AWS Glue · Data Quality · Pulumi

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  p0["Llegan los datos de préstamos<br/>AWS Glue"]
  subgraph p1["Tres revisiones"]
    direction TB
    p1n0["Un catálogo de cada tabla"]
    p1n1["Cambios de estructura"]
    p1n2["Reglas de calidad"]
  end
  p2["Un registro que se puede auditar"]
  p3["Datos listos para usar"]
  p0 --> p1 --> p2 --> p3
```

**Por qué así.** Cargar, revisar y usar los datos son pasos separados, así un problema se detiene antes de llegar al negocio.

</details>
