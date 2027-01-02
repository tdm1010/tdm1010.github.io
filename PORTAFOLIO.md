# Portafolio

[Mi página](https://tdm1010.github.io) · [LinkedIn](https://www.linkedin.com/in/tomas-diaz-mancilla/) · [Mi perfil de GitHub](https://github.com/tdm1010)

Cincuenta y dos proyectos en ocho áreas. Unos los construí y otros son diseños de arquitectura. Los dibujos son generales: muestran cómo funciona cada solución, sin datos de ningún cliente.

- [Agentes de IA](#agentes-de-ia): Plataforma multiagente en AWS · Agente Lakehouse Analyst · Agente de observabilidad de pipelines · Agente que prueba una app · Agente de costos diarios de la nube · Agente para diagnóstico de suelos · Avisos de pedidos perdidos · Fábrica de propuestas con agentes · Asistente para asambleas de vecinos
- [RAG](#rag): Asistente bíblico Moré AI · Agente de salud en WhatsApp · RAG para documentos complejos · Asistente de salud infantil · Revisión de búsqueda con IA para educación · De guías aéreas a la aduana · Lector de licitaciones
- [Arquitectura](#arquitectura): Arquitectura de datos para biofarma · Assessment de data lake para energía · Plataforma de ML para imágenes de virus · Punto de venta que funciona sin internet · Cierre ordenado de una plataforma · Árbitro del inventario · Todos los canales, un solo expediente
- [Ingeniería de datos](#ingeniería-de-datos): Pipeline de estudios clínicos USDM · Lakehouse de medidores inteligentes · Lakehouse financiero global · Plataforma de datos para contact center · Automatización de datos del mercado eléctrico · Una sola versión de la verdad
- [Ciencia de datos](#ciencia-de-datos): Scoring de crédito en tiempo real · Evaluación de LLM para IA de voz · Pronósticos para el mercado eléctrico · Modelos de riesgo de crédito para energía solar · Transcripción de audio en GPU · Score de cobranza · Sensor de actividad para diabetes
- [Infraestructura](#infraestructura): Migración de analítica a Databricks · Orquestador de MLOps en Databricks · CI/CD para Databricks · Base de nube de bajo costo para una tienda
- [Analítica y BI](#analítica-y-bi): Tableros de FinOps en AWS · Data lake de e-commerce · Plataforma de datos para farmacias · Data warehouse de ventas · Pregúntale a tu tablero · Copiloto del mostrador
- [Seguridad y gobierno](#seguridad-y-gobierno): API de scoring con datos cifrados · Landing zone multicuenta en AWS · Gobierno de datos para una fintech · Agentes para una empresa de ciberseguridad · Agente de quejas para una fintech regulada · Embudo de inversionistas por etapas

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

**El resultado.** Está en producción. Si algo falla, la tarea espera en la fila y no se pierde.

**Lo que aprendí.** Protege lo que ya funciona antes de agregar algo nuevo.

Hecho con: Amazon Bedrock · Kubernetes

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Quién pide"]
    direction TB
    n_per["Una persona pide el trabajo"]
  end
  subgraph z1["Coordinación"]
    direction TB
    n_orq["El agente principal reparte<br/>Amazon Bedrock"]
  end
  subgraph z2["Filas"]
    direction TB
    n_fila["Nada se pierde"]
  end
  subgraph z3["Especialistas"]
    direction TB
    n_ia["La IA interpreta<br/>Amazon Bedrock"]
    n_cod["El código hace las cuentas<br/>Python"]
  end
  subgraph z4["La decisión"]
    direction TB
    n_ok["Una persona aprueba"]
  end
  n_per --> n_orq
  n_orq --> n_fila
  n_fila --> n_ia
  n_fila --> n_cod
  n_ia --> n_ok
  n_cod --> n_ok
  n_ia --> n_cod
```

- **Una persona pide el trabajo**: Lo explica con sus palabras, en una conversación.
- **El agente principal reparte** (Amazon Bedrock): Entiende qué se necesita, lo parte en tareas y le da cada una al especialista correcto.
- **Nada se pierde**: Cada tarea espera en una fila hasta terminarse. Si algo falla, ahí se queda y se vuelve a intentar.
- **La IA interpreta** (Amazon Bedrock): Lee, clasifica y redacta. Nunca hace las cuentas.
- **El código hace las cuentas** (Python): La misma entrada siempre da el mismo resultado, y se puede explicar.
- **Una persona aprueba**: Nada avanza sin que alguien lo revise.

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

**Qué se decidió y por qué**

- **Un adaptador por canal**: El agente nunca sabe si le hablan por Teams o por WhatsApp. Sumar un canal no lo toca.
- **Permisos por etiquetas**: Tres reglas reemplazan más de 18, y una tabla nueva solo necesita su etiqueta.
- **Una base por empresa**: Es más fácil de entender y de auditar que una tabla compartida con un filtro.
- **Botones que no llaman a la IA**: Ordenar o cambiar de página usa lo ya consultado. Cuesta casi nada.

**Qué salió mal y cómo se resolvió**

- **Los permisos no se estaban aplicando**: El servicio trae un permiso heredado que deja pasar a todos. Se quitó de cada base y cada tabla, y después se probó caso por caso.
- **La IA inventaba llamadas a sus herramientas**: Estaban declaradas de una forma que el framework no reconocía. Se corrigió la declaración.
- **Consultas lentas**: Se le dieron las formas válidas de unir las tablas, para que no las adivine.

**El resultado.** Ha contestado en Teams y en WhatsApp, con datos de ejemplo de tres tipos de empresa: comercio, farmacia y clínica. Está hecho para instalarse en la cuenta de cada empresa.

**Lo que aprendí.** Los permisos van en los datos, no en las instrucciones que le das a la IA.

Hecho con: Amazon Bedrock · Bedrock AgentCore · Amazon Athena · Apache Iceberg · AWS Lake Formation · Azure · Terraform

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Canales"]
    direction TB
    n_teams["Pregunta en Teams<br/>Azure Bot Service"]
    n_wa["O en WhatsApp<br/>SNS + SQS"]
  end
  subgraph z1["Quién eres"]
    direction TB
    n_id["Tu cuenta de la empresa<br/>Entra ID + Cognito"]
    n_cred["Credenciales que se vencen<br/>AWS STS"]
  end
  subgraph z2["Agente"]
    direction TB
    n_ag["Entiende y escribe el SQL<br/>Strands + AgentCore"]
    n_mem["Recuerda y pagina<br/>DynamoDB"]
  end
  subgraph z3["Permisos"]
    direction TB
    n_lf["Qué tablas y columnas<br/>Lake Formation"]
  end
  subgraph z4["Datos"]
    direction TB
    n_ath["Corre la consulta<br/>Amazon Athena"]
    n_ice["Las tablas de la empresa<br/>Iceberg + S3"]
  end
  n_teams --> n_id
  n_wa --> n_id
  n_id --> n_cred
  n_cred --> n_ag
  n_ag --> n_mem
  n_ag --> n_lf
  n_lf --> n_ath
  n_ath --> n_ice
```

- **Pregunta en Teams** (Azure Bot Service): Cada canal tiene su propio adaptador. Si uno falla, el otro sigue.
- **O en WhatsApp** (SNS + SQS): Solo entran números dados de alta. Si algo falla, el mensaje espera en una fila.
- **Tu cuenta de la empresa** (Entra ID + Cognito): Entras una vez con tu cuenta del trabajo. AWS decide tu empresa y tu puesto, no el agente.
- **Credenciales que se vencen** (AWS STS): El agente no puede leer datos con su propia identidad. Usa la tuya, por un rato.
- **Entiende y escribe el SQL** (Strands + AgentCore): Tiene cuatro herramientas: listar empresas, listar tablas, describir una tabla y consultar. Sabe cómo se unen las tablas.
- **Recuerda y pagina** (DynamoDB): Guarda los últimos siete turnos. Ordenar o ver más filas no vuelve a llamar al modelo.
- **Qué tablas y columnas** (Lake Formation): Los permisos van por etiquetas. Tres reglas hacen el trabajo de más de 18.
- **Corre la consulta** (Amazon Athena): No hay un servidor que mantener prendido: se paga por consulta.
- **Las tablas de la empresa** (Iceberg + S3): 18 tablas con datos de ejemplo de tres giros.

**Por qué así.** Los permisos están en los datos y no en el prompt. Si la IA se equivoca o alguien intenta engañarla, AWS igual dice que no.

</details>

### Agente de observabilidad de pipelines

*De unas 2 horas a minutos · EY*

**El reto.** Un proceso de datos puede fallar de dos formas. A veces se detiene y salta una alerta. Otras veces todo sale en verde, pero los datos están mal: pueden pasar días o semanas antes de que alguien lo note. Y luego un experto pasaba unas 2 horas revisando registros para hallar la causa.

**Qué hice**

- Fui el líder técnico y el arquitecto: diseñé la solución y dirigí el trabajo, en tres etapas cortas.
- Diseñé dos formas de entrar: una ronda cada hora, que encuentra las fallas silenciosas, y otra inmediata para cuando algo se detiene.
- Le di al agente solo las herramientas que necesita: cuatro para leer pistas y una para mandar la tarjeta.
- Definí lo que entrega: una tarjeta con qué falló, qué tan grave es, la causa y el arreglo.
- Elegí servicios que se pagan solo cuando corren.

**Qué se decidió y por qué**

- **Dos formas de entrar**: Si solo entrara con un error, nunca vería una falla silenciosa. Por eso también hace una ronda cada hora.
- **Pocas herramientas, y ninguna para arreglar**: Puede leer registros, código, archivos y lo que anota el almacén, y mandar una tarjeta. El arreglo lo decide una persona.
- **EMR Serverless, y no un clúster de EMR**: Un clúster siempre encendido cobra aunque no corra nada, y alguien lo tiene que administrar. Este arranca con el trabajo y se apaga al terminar.
- **Redshift Serverless, y no uno fijo**: La misma razón: se paga por las consultas y no hay un clúster que cuidar.
- **Airflow en Docker, y no el administrado**: La versión administrada de Amazon (MWAA) cobra todo el tiempo. Para una prueba de concepto, bastaba un contenedor.

**Qué salió mal y cómo se resolvió**

- **No había una fuente de datos que se pudiera usar**: Se construyó una simulada: una función de Lambda detrás de API Gateway, que contesta como un sistema de verdad. Da datos buenos o con una falla a propósito. Así se pudo probar sin tocar datos reales.

**El resultado.** En la prueba de concepto, un diagnóstico pasó de unas 2 horas a minutos. Funcionó de principio a fin con datos simulados, y se mostró atrapando un cambio en los archivos de las dos formas: la silenciosa y la que detiene el proceso. Se presentó y se aprobó para pasar a implementación.

Hecho con: Amazon Bedrock AgentCore · Strands Agents · AWS Lambda · API Gateway · SNS · S3 · EMR Serverless · Redshift Serverless · Apache Airflow

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["La fuente de prueba"]
    direction TB
    n_src["Crea datos de prueba<br/>AWS Lambda"]
    n_api["Los entrega<br/>API Gateway"]
  end
  subgraph z1["Quien dirige"]
    direction TB
    n_dag["Dirige cada paso<br/>Apache Airflow, en Docker"]
  end
  subgraph z2["El proceso de datos"]
    direction TB
    n_s1["Datos como llegan<br/>Amazon S3"]
    n_e1["Corrige los tipos<br/>EMR Serverless"]
    n_s2["Datos limpios<br/>Amazon S3"]
    n_e2["Arma las tablas<br/>EMR Serverless"]
    n_s3["Tablas terminadas<br/>Amazon S3"]
    n_red["Tablas para consultar<br/>Redshift Serverless"]
    n_log["Registros y código<br/>Amazon S3"]
  end
  subgraph z3["Agente"]
    direction TB
    n_ron["Despierta al agente<br/>AWS Lambda"]
    n_ag["Razona la causa<br/>Bedrock AgentCore + Strands"]
    n_sns["Manda la tarjeta<br/>Amazon SNS"]
    n_per["Una persona decide"]
  end
  n_src --> n_api
  n_api --> n_dag
  n_dag --> n_s1
  n_dag --> n_e1
  n_s1 --> n_e1
  n_e1 --> n_s2
  n_s2 --> n_e2
  n_e2 --> n_s3
  n_s3 --> n_red
  n_e1 --> n_log
  n_e2 --> n_log
  n_dag --> n_ron
  n_ron --> n_ag
  n_log --> n_ag
  n_s1 --> n_ag
  n_red --> n_ag
  n_ag --> n_sns
  n_sns --> n_per
```

- **Crea datos de prueba** (AWS Lambda): No había una fuente que se pudiera usar, así que se construyó una. Esta función contesta con datos inventados, buenos o con una falla a propósito.
- **Los entrega** (API Gateway): La puerta de esa fuente. El proceso pide aquí los datos, como lo haría con un sistema de verdad, y los recibe en JSON.
- **Dirige cada paso** (Apache Airflow, en Docker): Pide los datos, guarda cada tabla por separado y arranca cada paso en su orden. También despierta al agente.
- **Datos como llegan** (Amazon S3): La primera parada. Cada tabla se guarda tal como vino, para poder volver siempre al original.
- **Corrige los tipos** (EMR Serverless): Un trabajo de Spark convierte textos en fechas y números, y hace la limpieza básica. Se apaga al terminar.
- **Datos limpios** (Amazon S3): La segunda parada: los mismos datos, ya con el tipo correcto.
- **Arma las tablas** (EMR Serverless): Otro trabajo de Spark actualiza las tablas finales con lo nuevo.
- **Tablas terminadas** (Amazon S3): Las tablas listas para cargarse, guardadas como archivos.
- **Tablas para consultar** (Redshift Serverless): Carga las tablas con COPY, y aquí las consulta la gente. También anota cada carga, y eso lo lee el agente.
- **Registros y código** (Amazon S3): Aquí dejan los dos trabajos de Spark lo que hicieron, sus mensajes y el código que corrió. Es la pista principal del agente.
- **Despierta al agente** (AWS Lambda): Llama al agente con una orden corta: revisa los registros y avisa solo si hace falta. Corre cada hora, y también cuando un paso falla.
- **Razona la causa** (Bedrock AgentCore + Strands): Sabe qué columnas y archivos debería haber. Elige qué pista leer, compara y explica la causa. Tiene cinco herramientas: cuatro leen y una avisa.
- **Manda la tarjeta** (Amazon SNS): La tarjeta de incidente llega por correo al equipo: qué falló, qué tan grave es, por qué y cómo arreglarlo.
- **Una persona decide**: El agente no arregla nada por su cuenta. Quien conoce el proceso lee la tarjeta y decide.

**Por qué así.** Una regla solo atrapa lo que alguien ya previó. El agente junta varias pistas, explica la causa y le deja la decisión a una persona.

</details>

### Agente que prueba una app

*Usa la app como lo haría una persona · 2026*

**El reto.** Antes de publicar un cambio, alguien revisaba la app criterio por criterio, a mano, y había que repetirlo cada vez.

**Qué hice**

- Lideré el proyecto. El código lo escribió un desarrollador del equipo.
- Le dimos al agente un formato fijo: qué se prueba, cuándo pasa y cómo llegar ahí.
- Separamos platicar de probar, para que no abra el navegador sin motivo.
- Hicimos que guarde capturas y un registro de cada paso.

**Qué se decidió y por qué**

- **Un formato fijo en lugar de texto libre**: La misma prueba se puede repetir mañana y comparar.
- **Un solo intento de entrada**: Para no bloquear una cuenta real por insistir.
- **Un ajuste a la vez**: Si se cambian dos juntas, no se sabe cuál ayudó.

**El resultado.** La prueba de concepto se entregó y se aceptó. Corre en la computadora de quien prueba y deja la evidencia de cada paso, para que una persona tenga la última palabra.

**Lo que aprendí.** «Bloqueado» no es lo mismo que «fallido». Confundirlos culpa a la app de algo que no hizo.

Hecho con: Strands Agents · Amazon Bedrock · Amazon Nova Act · Playwright

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Qué debe funcionar"]
    direction TB
    n_con["Los criterios de aceptación<br/>Un formato fijo"]
  end
  subgraph z1["Agente"]
    direction TB
    n_ag["Los convierte en escenarios<br/>Strands"]
    n_ia["Razona cada paso<br/>Claude + Bedrock"]
  end
  subgraph z2["Usa la app"]
    direction TB
    n_nav["Un navegador de verdad<br/>Nova Act + Playwright"]
  end
  subgraph z3["Evidencia"]
    direction TB
    n_ev["Guarda cada paso<br/>Capturas y registro"]
    n_rep["Cuatro resultados posibles<br/>Reporte"]
  end
  n_con --> n_ag
  n_ag --> n_ia
  n_ia --> n_nav
  n_nav --> n_ev
  n_ev --> n_rep
```

- **Los criterios de aceptación** (Un formato fijo): Con un formato fijo, la prueba se puede repetir igual.
- **Los convierte en escenarios** (Strands): Prioridad, condiciones previas, pasos y cuándo se considera bloqueado.
- **Razona cada paso** (Claude + Bedrock): Decide qué hacer en la pantalla que está viendo.
- **Un navegador de verdad** (Nova Act + Playwright): Toca y escribe como una persona. Un solo intento de entrada, para no bloquear cuentas.
- **Guarda cada paso** (Capturas y registro): Si alguien duda del resultado, puede ver qué pasó.
- **Cuatro resultados posibles** (Reporte): Aprobado, fallido, bloqueado o no ejecutado. Bloqueado no es lo mismo que fallido.

**Por qué así.** Un agente puede decir «aprobado» por error. Por eso no solo da un resultado: también deja la evidencia.

</details>

### Agente de costos diarios de la nube

*El gasto llega por correo cada día · 2026*

**El reto.** Un cargo de red aparecía cada día y nadie sabía quién lo había creado. Hacía falta un aviso diario, sin abrir la consola.

**Qué hice**

- Hice el reporte, los permisos y la operación, sobre una plataforma de agentes de código abierto.
- Dejé las cuentas en código: el modelo solo puede correr el script.
- Hice que compare cada día con el anterior y con la semana, y que estime el cierre del mes.
- Le di acceso de solo lectura.

**Qué se decidió y por qué**

- **Reportar el día de hace dos**: AWS tarda de 24 a 48 horas en asentar el gasto. El de ayer saldría incompleto.
- **Un correo y no un tablero**: El tablero costaba más que la cuenta que vigilaba.
- **Avisar solo si de verdad importa**: Tiene que subir mucho contra el promedio y además pasar de un dólar. Si no, todo es ruido.

**Qué salió mal y cómo se resolvió**

- **Retiraron el modelo de IA**: Y ese día no hubo reporte. Quedó escrito cómo cambiarlo y probarlo en minutos.
- **Las cuentas nuevas no aparecían**: Sin gasto, no salían en la factura. Ahora la lista viene de la organización.

**El resultado.** Funciona todos los días. El primer cargo que sacó a la luz llevó a limpiar recursos que ya nadie usaba.

**Lo que aprendí.** Si una tarea siempre es igual, basta un script. La IA aporta cuando alguien pregunta.

Hecho con: OpenClaw · Docker · Node.js · AWS Cost Explorer · Amazon SES

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Cada día"]
    direction TB
    n_rel["Arranca solo<br/>6 p. m."]
  end
  subgraph z1["Agente"]
    direction TB
    n_ag["Solo corre una tarea<br/>OpenClaw + Docker"]
  end
  subgraph z2["Los números"]
    direction TB
    n_scr["El código hace las cuentas<br/>Node.js"]
    n_ce["El gasto oficial<br/>Cost Explorer"]
  end
  subgraph z3["El aviso"]
    direction TB
    n_mail["Correo<br/>Amazon SES"]
    n_chat["Chat<br/>Google Chat"]
  end
  n_rel --> n_ag
  n_ag --> n_scr
  n_scr --> n_ce
  n_scr --> n_mail
  n_scr --> n_chat
```

- **Arranca solo** (6 p. m.): Recuerda el último día que mandó, para no repetirlo.
- **Solo corre una tarea** (OpenClaw + Docker): El modelo solo puede correr el script. No tiene permiso de calcular ni de escribir cifras.
- **El código hace las cuentas** (Node.js): Compara el día con el anterior y con la semana, y estima el cierre del mes.
- **El gasto oficial** (Cost Explorer): Por cuenta, servicio, proyecto y modelo de IA. Con acceso de solo lectura.
- **Correo** (Amazon SES): El reporte completo, cuenta por cuenta.
- **Chat** (Google Chat): El resumen, y ahí mismo se le puede preguntar.

**Por qué así.** Un correo diario cuesta menos que un tablero. En el laboratorio, el tablero llegó a costar más que la cuenta que vigilaba.

</details>

### Agente para diagnóstico de suelos

*Documentos técnicos y datos del campo, en una respuesta · 2025*

**El reto.** El conocimiento estaba en documentos y las mediciones en una base de datos. Un chat genérico no conocía ninguno de los dos.

**Qué hice**

- Lideré el proyecto.
- Separamos dos herramientas: una para documentos y otra para datos.
- Comparamos dos formas de buscar por significado, en costo y desempeño.
- Comparamos las respuestas con y sin los documentos de la empresa.

**Qué se decidió y por qué**

- **La base de datos de siempre, con vectores**: Se comparó con un buscador aparte, en costo y desempeño.
- **Sin entrenar un modelo propio**: Primero hay que saber si basta con un buen contexto.

**El resultado.** La prueba de concepto se entregó y se aceptó, con 41 casos de prueba y un manual de cómo se debe comportar el agente.

**Lo que aprendí.** Antes de sumar otro buscador, hay que compararlo con la base que ya tienes.

Hecho con: Strands Agents · Amazon Bedrock AgentCore · Aurora PostgreSQL · MongoDB · DynamoDB

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["La pregunta"]
    direction TB
    n_app["La app de la empresa"]
  end
  subgraph z1["Agente"]
    direction TB
    n_ag["Decide dónde buscar<br/>Strands + AgentCore"]
    n_ia["Razona y escribe<br/>Amazon Bedrock"]
  end
  subgraph z2["Dos herramientas"]
    direction TB
    n_vec["Documentos técnicos<br/>Aurora + pgvector"]
    n_mon["Datos del campo<br/>MongoDB"]
    n_mem["Historial<br/>DynamoDB"]
  end
  n_app --> n_ag
  n_ag --> n_ia
  n_ag --> n_vec
  n_ag --> n_mon
  n_ag --> n_mem
```

- **La app de la empresa**: Manda la pregunta y recibe la respuesta.
- **Decide dónde buscar** (Strands + AgentCore): Elige entre dos herramientas: documentos o datos.
- **Razona y escribe** (Amazon Bedrock): Sin ajustar el modelo: para esta etapa bastó un buen contexto.
- **Documentos técnicos** (Aurora + pgvector): Se comparó con un buscador aparte, en costo y desempeño.
- **Datos del campo** (MongoDB): La base que la empresa ya tenía.
- **Historial** (DynamoDB): Fuera del agente, para que no se pierda si se reinicia.

**Por qué así.** Los documentos y los datos son preguntas distintas. Con dos herramientas separadas se sabe de dónde salió cada respuesta.

</details>

### Avisos de pedidos perdidos

*Un diseño: avisa antes de que llame el cliente · 2026 · Diseño de arquitectura*

**El reto.** Unos pedidos no llegaban y otros se quedaban bloqueados. Se descubrían en revisiones a mano, cuando el cliente ya estaba esperando.

**Qué hice**

- Diseñé la arquitectura, el plan y los costos, como líder técnico.
- Puse primero la detección y dejé el chat como apoyo.
- Elegí reglas simples en lugar de machine learning: el problema es claro y se debe poder explicar.
- Dejé por escrito qué contesta el agente y qué no.

**Qué se decidió y por qué**

- **Reglas y no machine learning**: Si se puede explicar con una regla, es más seguro.
- **Leer los cambios, sin tocar los sistemas**: Para no frenar a los que venden.
- **Vigilar al vigilante**: La alarma más importante es la que dice que la copia se detuvo.

**Qué podía fallar y cómo lo resuelve el diseño**

- **El primer diseño giraba alrededor del chat**: En la tercera versión lo volteé: primero el aviso.

**El resultado.** Una arquitectura completa, con su plan y sus costos. Está pensada para revisar cada 15 minutos lo que se revisaba a mano dos veces al día.

**Lo que aprendí.** El valor suele estar en el aviso, no en el chat.

Hecho con: AWS DMS · Apache Iceberg · Amazon Athena · AWS Lambda · Amazon Bedrock · MCP · Microsoft Teams · Terraform

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Dos sistemas"]
    direction TB
    n_app["La app de ventas<br/>Su base de datos"]
    n_erp["El ERP<br/>Sistema de gestión"]
  end
  subgraph z1["Solo los cambios"]
    direction TB
    n_dms["Copia lo que cambió<br/>AWS DMS"]
    n_ice["El pedido completo<br/>Iceberg + Athena"]
  end
  subgraph z2["Avisa solo"]
    direction TB
    n_det["Revisa cada 15 minutos<br/>EventBridge + Lambda"]
    n_ag["Ayuda a investigar<br/>Bedrock + MCP"]
  end
  subgraph z3["Donde ya están"]
    direction TB
    n_tm["Aviso en el chat del equipo<br/>Microsoft Teams"]
  end
  n_app --> n_dms
  n_erp --> n_dms
  n_dms --> n_ice
  n_ice --> n_det
  n_ice --> n_ag
  n_det --> n_tm
  n_ag --> n_tm
```

- **La app de ventas** (Su base de datos): Donde nace el pedido.
- **El ERP** (Sistema de gestión): A donde debe llegar. A veces no llega, o se queda bloqueado.
- **Copia lo que cambió** (AWS DMS): Lee el registro de cambios, sin cargar a los sistemas de producción.
- **El pedido completo** (Iceberg + Athena): Une lo que dice la app con lo que dice el ERP.
- **Revisa cada 15 minutos** (EventBridge + Lambda): Reglas fijas: no llegó en 20 minutos, o está bloqueado. No repite avisos.
- **Ayuda a investigar** (Bedrock + MCP): Usa consultas fijas. El modelo no escribe SQL.
- **Aviso en el chat del equipo** (Microsoft Teams): Si no hay nada que avisar, silencio. Cada vendedor ve solo lo suyo.

**Por qué así.** Primero los avisos y después el chat. Si hay que preguntar, el pedido ya se perdió.

</details>

### Fábrica de propuestas con agentes

*Unos agentes escriben y otros revisan · 2026*

**El reto.** Los errores se descubrían tarde. Por ejemplo, un total que decía una cosa en el Word y otra en el Excel.

**Qué hice**

- La construí de principio a fin.
- Le di a cada agente un solo trabajo: calificar, juntar lo que se sabe, escribir o revisar.
- Puse dos revisiones antes de entregar: programas para lo exacto y un agente para lo que debe tener sentido.
- Construí la conexión que sube los archivos a Google Drive.
- Comparé dos modelos antes de elegir uno.

**Qué se decidió y por qué**

- **Archivos de Office, y no documentos de Google**: Dan más control del formato, y una propuesta tiene que verse bien.
- **Dos revisiones distintas**: Un programa revisa sumas y estructura sin cansarse. Un agente lee para encontrar lo que no suena bien.
- **Buscar cada sección por su nombre, y no por su posición**: Las plantillas cambian. Si el programa busca «el renglón 12», se rompe con el primer cambio.
- **Elegir el modelo comparando**: Probé dos antes de decidir.

**Qué salió mal y cómo se resolvió**

- **Las partes dejaron de coincidir entre sí**: Las plantillas, los prompts y los revisores habían cambiado cada uno por su lado. Una auditoría los volvió a alinear.
- **Cifras que no coincidían entre dos archivos**: Antes se descubrían tarde. Ahora un programa revisa cada archivo y un agente compara uno con el otro antes de subirlos.

**El resultado.** Se usa de forma interna y sigue evolucionando. Un programa revisa cada archivo y un agente compara uno con otro antes de entregarlos.

**Lo que aprendí.** Un agente que escribe necesita otro que dude.

Hecho con: Claude Code · MCP · FastMCP · Python · openpyxl · python-docx · Google Drive · Lucid

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["La oportunidad"]
    direction TB
    n_opo["Notas y documentos"]
    n_orq["Decide a quién le toca<br/>Claude Code"]
  end
  subgraph z1["Entender"]
    direction TB
    n_cal["¿Vale la pena?<br/>Agente que califica"]
    n_dia["Junta lo que se sabe<br/>Diagnóstico"]
  end
  subgraph z2["Escribir"]
    direction TB
    n_pro["Escribe la propuesta<br/>Agente de propuestas"]
    n_off["El Word y el Excel<br/>openpyxl + python-docx"]
  end
  subgraph z3["Dudar"]
    direction TB
    n_val["Revisa lo exacto<br/>Python"]
    n_sen["Revisa que tenga sentido<br/>Agente revisor"]
  end
  subgraph z4["Entregar"]
    direction TB
    n_mcp["Sube los archivos<br/>FastMCP + Google Drive"]
    n_equ["El equipo la recibe<br/>Lucid"]
  end
  n_opo --> n_orq
  n_orq --> n_cal
  n_cal --> n_dia
  n_dia --> n_pro
  n_pro --> n_off
  n_off --> n_val
  n_val --> n_sen
  n_sen --> n_mcp
  n_mcp --> n_equ
```

- **Notas y documentos**: Lo que se sabe de la empresa y de lo que necesita.
- **Decide a quién le toca** (Claude Code): Recibe la oportunidad y llama al agente que corresponde en cada etapa.
- **¿Vale la pena?** (Agente que califica): Evalúa la oportunidad y entrega un reporte, antes de que alguien le dedique horas.
- **Junta lo que se sabe** (Diagnóstico): Convierte notas y archivos sueltos en una sola base para escribir.
- **Escribe la propuesta** (Agente de propuestas): Sigue las plantillas y trabaja sobre esa única base.
- **El Word y el Excel** (openpyxl + python-docx): Salen como archivos de Office, listos para abrir y editar.
- **Revisa lo exacto** (Python): Estructura, sumas y nombres, en cada archivo.
- **Revisa que tenga sentido** (Agente revisor): Compara los dos archivos y lee la propuesta como lo haría un revisor exigente.
- **Sube los archivos** (FastMCP + Google Drive): Una conexión propia los lleva a la carpeta compartida.
- **El equipo la recibe** (Lucid): Con los diagramas listos para quien lo va a construir.

**Por qué así.** Un programa atrapa lo exacto, como una suma. Un agente atrapa lo que no tiene sentido. Ninguno basta por sí solo.

</details>

### Asistente para asambleas de vecinos

*Una propuesta: todos preguntan al mismo tiempo · 2025 · Diseño de arquitectura*

**El reto.** Todo el trabajo llega en unas horas, y la mayoría de las preguntas son las mismas.

**Qué hice**

- El equipo propuso una fila que recibe todos los mensajes y los reparte al ritmo que el sistema aguanta.
- Separamos las preguntas simples de las ambiguas antes de usar IA.
- Agregamos una revisión antes de enviar: que la respuesta esté completa y no muestre datos privados.
- Planeamos una versión para la mesa de ayuda, que cierra la solicitud o se la pasa a una persona.

**Qué se decidió y por qué**

- **Una fila en la entrada**: El día de la asamblea todo llega junto. La fila guarda cada mensaje hasta que se puede contestar.
- **Reglas primero e IA después**: Una pregunta repetida no necesita un modelo. La IA entra solo cuando la pregunta es ambigua.
- **Revisar antes de enviar, y no después**: Cuando un mensaje sale por WhatsApp, ya lo leyeron.

**Qué podía fallar y cómo lo resuelve el diseño**

- **Que todos escriban a la vez**: La fila absorbe el pico, así que no se pierde ningún mensaje aunque la respuesta tarde un poco más.
- **Una respuesta que muestre datos privados**: Un paso aparte revisa la privacidad y que no falte nada antes de que salga.

**El resultado.** Una propuesta de arquitectura pensada para el pico: una fila recibe todos los mensajes, las reglas contestan lo que se repite y una persona toma lo que la IA no resuelve.

**Lo que aprendí.** Si la mayoría de las preguntas se repiten, empieza con reglas. La IA es para el resto.

Hecho con: Twilio · Amazon API Gateway · Amazon SQS · AWS Lambda · Amazon Bedrock · DocumentDB · DynamoDB · Amazon S3

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["El vecino"]
    direction TB
    n_wa["Escribe por WhatsApp<br/>WhatsApp + Twilio"]
    n_api["Entra el mensaje<br/>API Gateway + Lambda"]
  end
  subgraph z1["Orden"]
    direction TB
    n_fila["Una fila para el pico<br/>Amazon SQS"]
    n_cla["¿Simple o difícil?<br/>AWS Lambda"]
  end
  subgraph z2["Respuesta"]
    direction TB
    n_bd["Lo simple, directo<br/>DocumentDB"]
    n_ia["Lo ambiguo, con IA<br/>Bedrock Agents"]
  end
  subgraph z3["Antes de salir"]
    direction TB
    n_rev["Una última revisión<br/>Un paso aparte"]
    n_sal["Llega la respuesta<br/>WhatsApp"]
  end
  n_wa --> n_api
  n_api --> n_fila
  n_fila --> n_cla
  n_cla --> n_bd
  n_cla --> n_ia
  n_bd --> n_rev
  n_ia --> n_rev
  n_rev --> n_sal
```

- **Escribe por WhatsApp** (WhatsApp + Twilio): Desde la misma aplicación que ya usa. No hay nada que instalar.
- **Entra el mensaje** (API Gateway + Lambda): Recibe cada mensaje y lo deja en la fila.
- **Una fila para el pico** (Amazon SQS): Guarda los mensajes cuando todos escriben a la vez.
- **¿Simple o difícil?** (AWS Lambda): Un clasificador con reglas decide el camino, sin IA.
- **Lo simple, directo** (DocumentDB): Se busca en la base de datos y se contesta.
- **Lo ambiguo, con IA** (Bedrock Agents): El agente entra solo cuando las reglas no alcanzan.
- **Una última revisión** (Un paso aparte): Revisa la privacidad y que la respuesta esté completa.
- **Llega la respuesta** (WhatsApp): En la misma conversación donde preguntó el vecino.

**Por qué así.** Lo difícil no es contestar, sino contestarles a todos en la misma hora. La fila se encarga del pico, y las reglas le dejan a la IA solo lo que la necesita.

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

**El resultado.** Ya funciona, por invitación, y cada cita se revisa antes de que la veas.

**Lo que aprendí.** El error caro no es el modelo de IA, es partir mal el texto.

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Donde preguntas"]
    direction TB
    n_app["Tu pregunta<br/>Web, iPhone y Android"]
    n_login["Tu propio espacio<br/>Amazon Cognito"]
  end
  subgraph z1["Dos búsquedas por separado"]
    direction TB
    n_biblia["La Biblia, primero<br/>Por versículo"]
    n_libros["Una biblioteca de cientos de libros<br/>Por párrafo"]
  end
  subgraph z2["Cómo busca"]
    direction TB
    n_sig["Por significado<br/>Vectores"]
    n_pal["Por palabra exacta<br/>Índice de texto"]
    n_sql["Por cita<br/>SQL · Turso"]
  end
  subgraph z3["La respuesta"]
    direction TB
    n_ia["La IA escribe<br/>Claude"]
    n_rev["Revisa cada cita<br/>En código"]
  end
  n_app --> n_login
  n_login --> n_biblia
  n_login --> n_libros
  n_biblia --> n_sig
  n_biblia --> n_pal
  n_libros --> n_sig
  n_libros --> n_pal
  n_pal --> n_sql
  n_sig --> n_ia
  n_sql --> n_ia
  n_ia --> n_rev
```

- **Tu pregunta** (Web, iPhone y Android): Una sola app web, empaquetada para celular con Capacitor.
- **Tu propio espacio** (Amazon Cognito): Cada persona entra con su cuenta y nadie lee las consultas de otra.
- **La Biblia, primero** (Por versículo): Busca versículo por versículo, que es preciso, y contesta con el pasaje completo, que da contexto.
- **Una biblioteca de cientos de libros** (Por párrafo): Tiene su propia búsqueda, para que la cantidad de libros nunca tape a la Escritura.
- **Por significado** (Vectores): Encuentra «no tengas miedo» cuando preguntas por ansiedad, aunque las palabras sean otras.
- **Por palabra exacta** (Índice de texto): Encuentra un nombre propio o una frase tal como está escrita.
- **Por cita** (SQL · Turso): Si pides un versículo exacto, sale de la base de datos y no por parecido.
- **La IA escribe** (Claude): Escribe solo con los pasajes que se encontraron.
- **Revisa cada cita** (En código): Compara cada cita con el original, palabra por palabra. Si no coincide, no la ves como cita.

**Por qué así.** La Biblia y la biblioteca se buscan por separado, para que los libros nunca tapen a la Escritura. Y las citas las revisa el código, no la IA.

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

**Qué se decidió y por qué**

- **Un modelo pequeño, elegido con pruebas**: Comparamos varios en una prueba propia. El modelo abierto que ganó sacó 91 % de los puntos por una fracción de centavo por respuesta. Los otros costaban de 4 a 19 veces más y sacaron menos.
- **Orientar primero, vender después**: Primero va lo delicado: orientar bien. Vender y cobrar se diseñaron como una etapa posterior.
- **Permisos por persona, en AWS**: El modelo no puede mezclar a dos personas porque no puede leer lo que AWS no le da.
- **El catálogo como archivo y no como base**: La gente escribe con errores, y hay que buscar lo parecido, no lo idéntico.

**Qué salió mal y cómo se resolvió**

- **Inventó marcas**: No tenía catálogo. Se conectó, y ahora el código bloquea cualquier marca que no esté ahí.
- **El documento correcto no aparecía**: Un resumen general lo tapaba. Salía en 23 % de las preguntas de prueba. Con una segunda búsqueda, solo en las fichas propias, subió a cerca de 80 %.
- **Se alarmaba de más**: Algunas dudas disparaban una urgencia que no era. Se graduaron las alarmas, y el mensaje de urgencia lo pone el código.
- **Un reintento perdía mensajes**: Se marcaban como vistos al empezar. Ahora hay dos pasos: en curso y hecho.

**El resultado.** Quedó construido y probado en una prueba interna con 11 personas. En las pruebas, las respuestas con alguna frase sin respaldo bajaron de 30 % a 11 %.

**Lo que aprendí.** Las reglas críticas van en código. Cuando estaban solo en el prompt, el modelo se las saltó dos veces.

Hecho con: Amazon Bedrock · WhatsApp

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Entrada"]
    direction TB
    n_wa["La duda<br/>WhatsApp"]
  end
  subgraph z1["Canal"]
    direction TB
    n_cola["Una fila, para no perder nada<br/>Amazon SQS"]
    n_canal["Traduce el canal<br/>AWS Lambda"]
  end
  subgraph z2["Quién es"]
    direction TB
    n_acepta["Primero el permiso<br/>DynamoDB"]
    n_ident["Permisos por persona<br/>Cognito + KMS"]
  end
  subgraph z3["Agente"]
    direction TB
    n_alarma["Urgencias, en código<br/>Python"]
    n_agente["El agente responde<br/>Strands + AgentCore"]
    n_revisa["Revisa antes de enviar<br/>Reglas en código"]
  end
  subgraph z4["Lo que consulta"]
    direction TB
    n_docs["Documentos médicos<br/>S3 Vectors"]
    n_cat["Catálogo<br/>Amazon S3"]
    n_suc["Sucursales cercanas<br/>Amazon S3"]
  end
  n_wa --> n_cola
  n_cola --> n_canal
  n_canal --> n_acepta
  n_acepta --> n_ident
  n_ident --> n_alarma
  n_alarma --> n_agente
  n_agente --> n_revisa
  n_agente --> n_docs
  n_agente --> n_cat
  n_agente --> n_suc
```

- **La duda** (WhatsApp): La persona escribe como habla, con todo y errores. AWS recibe el mensaje sin un servidor propio.
- **Una fila, para no perder nada** (Amazon SQS): Si algo falla, el mensaje se reintenta. A los cinco intentos pasa a una fila aparte y suena una alarma.
- **Traduce el canal** (AWS Lambda): Solo sabe de WhatsApp: formato, duplicados y un tope diario por persona. El agente nunca sabe en qué canal está.
- **Primero el permiso** (DynamoDB): Sin aceptar el aviso de privacidad, no se llama al agente. El primer mensaje espera cifrado hasta 30 minutos.
- **Permisos por persona** (Cognito + KMS): Cada plática recibe credenciales temporales que solo abren lo de esa persona. El modelo no puede mezclar a dos.
- **Urgencias, en código** (Python): Si hay riesgo de vida, sale un mensaje fijo sin pasar por el modelo.
- **El agente responde** (Strands + AgentCore): Decide qué consultar, recuerda lo último durante dos horas y escribe la respuesta con lo que encontró.
- **Revisa antes de enviar** (Reglas en código): Revisa dosis, alergias, embarazo y marcas. Si algo no tiene respaldo, reintenta o manda un mensaje seguro.
- **Documentos médicos** (S3 Vectors): Más de 1,000 documentos de fuentes públicas de salud, buscados por significado. Una segunda búsqueda mira solo las fichas propias.
- **Catálogo** (Amazon S3): Lo publica la plataforma de datos. El código bloquea cualquier marca que no esté ahí.
- **Sucursales cercanas** (Amazon S3): Usa la ubicación que comparte la persona para hallar las más cercanas. Las coordenadas no se guardan.

**Por qué así.** Las reglas de seguridad están en código porque el modelo se las saltó dos veces cuando solo estaban en el prompt. Lo que no puede fallar no se le deja a la IA.

</details>

### RAG para documentos complejos

*Con imágenes, tablas y formatos difíciles · EY*

**El reto.** La empresa quería usar IA con sus propios documentos y tener el control total de cómo se preparaban. En 2024 eso era difícil: las tablas de un Word o un PDF, las imágenes y las láminas perdían el orden o el sentido al convertirlas en vectores. Era un desarrollo nuevo, sin una versión anterior.

**Qué hice**

- Fui desarrollador, a cargo del código y de la arquitectura de datos.
- Construí el pipeline por módulos, para que cada tipo de documento use los que necesita.
- Escribí a la medida la lectura, la limpieza y los vectores, con Python y PySpark.
- Preparé todo el Confluence de la empresa, con metadatos para buscar más rápido.
- Probé la precisión con preguntas de las que ya se sabía la respuesta.

**Qué se decidió y por qué**

- **Un pipeline propio**: La empresa quería controlar cómo se leía cada documento y qué tan precisa era la búsqueda. Con código propio, cada paso se puede ver y cambiar.
- **Módulos separados**: Una página de Confluence y una lámina no necesitan los mismos pasos. Cada tipo de documento usa los módulos que necesita, y un formato nuevo no toca a los demás.
- **Metadatos junto a cada párrafo**: Reducen dónde buscar antes de comparar significados, y así contesta más rápido.

**Qué salió mal y cómo se resolvió**

- **Las tablas y las imágenes de Word y PDF**: Cada una tiene su módulo: uno conserva los renglones y columnas de la tabla, y otro saca el texto de las imágenes con OCR.
- **Texto desordenado**: Los modelos de ese momento no entendían oraciones sueltas o desordenadas. El texto se ordena antes de partirlo.
- **Confluence venía en HTML**: El modelo lo podía leer, pero con demasiado ruido. Primero se filtra y se limpia, para que solo quede el contenido.

**El resultado.** La empresa quedó con su propio pipeline para preparar documentos, con control de cada paso. Un demo mostró que funcionaba: alguien preguntaba, la búsqueda encontraba los párrafos y el modelo contestaba con ellos.

**Lo que aprendí.** Ordenar el texto antes de convertirlo en vectores. Cuando las oraciones llegan desordenadas, el modelo no entiende lo que dice el documento.

Hecho con: RAG · Databricks Jobs · Unity Catalog · Vector Search · Model endpoints · Databricks Apps · LangChain · Python · PySpark · OCR · Mistral · Llama

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Documentos de la empresa"]
    direction TB
    n_pdf["PDF"]
    n_doc["Word"]
    n_ppt["Presentaciones"]
    n_xls["Excel"]
    n_cnf["Confluence"]
  end
  subgraph z1["Databricks Jobs"]
    direction TB
    n_job["Corre los módulos<br/>Databricks Jobs"]
    n_lan["Une las piezas<br/>LangChain"]
    n_lee["Lee cada formato<br/>Python · PySpark"]
    n_ima["Texto de las imágenes<br/>OCR"]
    n_tab["Conserva las tablas<br/>Python · PySpark"]
    n_htm["Limpia el HTML<br/>Python · PySpark"]
    n_ord["Ordena el texto<br/>Python · PySpark"]
    n_par["Parte y etiqueta<br/>Con metadatos"]
    n_vec["Hace los vectores<br/>Mistral · Llama"]
  end
  subgraph z2["Unity Catalog"]
    direction TB
    n_cat["Párrafos limpios<br/>Con metadatos"]
  end
  subgraph z3["Vector Search"]
    direction TB
    n_bus["Encuentra el párrafo<br/>Por significado"]
  end
  subgraph z4["Model endpoint"]
    direction TB
    n_ia["Escribe la respuesta<br/>Mistral · Llama"]
  end
  subgraph z5["Databricks Apps"]
    direction TB
    n_app["Pregunta y lee<br/>Demo"]
  end
  subgraph z6["Pruebas de precisión"]
    direction TB
    n_pre["Preguntas de prueba<br/>Con respuesta conocida"]
    n_mid["Mide la precisión<br/>Pruebas unitarias"]
  end
  n_pdf --> n_lee
  n_doc --> n_lee
  n_ppt --> n_lee
  n_xls --> n_lee
  n_cnf --> n_lee
  n_job --> n_lee
  n_lan --> n_lee
  n_lee --> n_ima
  n_lee --> n_tab
  n_lee --> n_htm
  n_ima --> n_ord
  n_tab --> n_ord
  n_htm --> n_ord
  n_ord --> n_par
  n_par --> n_vec
  n_vec --> n_cat
  n_cat --> n_bus
  n_bus --> n_ia
  n_ia --> n_app
  n_app --> n_bus
  n_pre --> n_mid
  n_mid --> n_bus
```

- **PDF**: Texto, imágenes y tablas, a veces en la misma hoja.
- **Word**: Sus tablas fueron de lo más difícil de convertir en vectores.
- **Presentaciones**: Cada cuadro de texto está suelto, así que hay que reconstruir el orden.
- **Excel**: Un número solo se entiende con su renglón y su columna.
- **Confluence**: Toda la documentación interna de la empresa. Cada página viene en HTML.
- **Corre los módulos** (Databricks Jobs): Arranca los módulos y cuida su orden.
- **Une las piezas** (LangChain): Es la librería que conecta todo en el código: los lectores, el corte, los vectores, la búsqueda y el modelo que contesta. Cada tipo de documento usa los módulos que necesita.
- **Lee cada formato** (Python · PySpark): Abre cada documento con el lector de su formato y manda cada parte a su módulo.
- **Texto de las imágenes** (OCR): Saca el texto de las imágenes, para que también se pueda encontrar lo que dicen.
- **Conserva las tablas** (Python · PySpark): Cada dato se queda con su renglón y su columna. Si no, una tabla se vuelve palabras sueltas.
- **Limpia el HTML** (Python · PySpark): Filtra los menús y las etiquetas de cada página de Confluence y deja solo el contenido.
- **Ordena el texto** (Python · PySpark): Junta las partes en el orden en que las leería una persona. Con oraciones desordenadas, el modelo no entiende el documento.
- **Parte y etiqueta** (Con metadatos): Parte el texto en párrafos y le agrega metadatos a cada uno, para buscar más rápido.
- **Hace los vectores** (Mistral · Llama): Un modelo convierte cada párrafo en una lista de números que representa su significado.
- **Párrafos limpios** (Con metadatos): Cada párrafo se guarda con sus metadatos y su vector. El catálogo controla quién puede leer qué.
- **Encuentra el párrafo** (Por significado): Compara la pregunta con todos los párrafos y devuelve los más parecidos en significado. Hoy Databricks lo llama AI Search.
- **Escribe la respuesta** (Mistral · Llama): Recibe la pregunta y los párrafos encontrados, y contesta con ellos.
- **Pregunta y lee** (Demo): Una pantalla para hacer preguntas y leer las respuestas. Se hizo para mostrar que el pipeline funcionaba.
- **Preguntas de prueba** (Con respuesta conocida): Preguntas de las que ya se sabía cuál era la información correcta.
- **Mide la precisión** (Pruebas unitarias): Hace cada pregunta y revisa si la búsqueda trae la información correcta.

**Por qué así.** Cada tipo de documento pasa por sus propios módulos antes de volverse vectores. Si el texto llega desordenado, la búsqueda no lo encuentra y el modelo no lo entiende.

</details>

### Asistente de salud infantil

*Orienta a los papás, no diagnostica · 2025 – 2026*

**El reto.** Los papás preguntan de madrugada, y un chat general puede contestar cualquier cosa. La orientación tenía que salir de contenido revisado.

**Qué hice**

- Lideré las dos fases. El código lo escribió el equipo.
- Probamos dos caminos antes de elegir: modelos de código abierto y servicios administrados.
- Conectamos el asistente al chat que la empresa ya usaba.
- En la segunda fase provocamos fallas a propósito para comprobar que sonaran las alarmas.

**Qué se decidió y por qué**

- **Probar antes de elegir**: Modelos de código abierto y servicios administrados, con el mismo caso.
- **Mover la plataforma sin tocar lo médico**: Así no hace falta validar todo otra vez.
- **Métricas propias**: Las del servicio dicen si está prendido. Las propias dicen si está contestando.

**El resultado.** Las dos fases se entregaron y se aceptaron, con manuales y capacitación para el equipo de la empresa.

**Lo que aprendí.** Si la plataforma y la lógica médica están separadas, puedes cambiar una sin tocar la otra.

Hecho con: Amazon Bedrock · AgentCore · LangGraph · Aurora PostgreSQL · DynamoDB · Terraform

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Donde preguntan los papás"]
    direction TB
    n_chat["El chat que ya usan<br/>La plataforma de la empresa"]
  end
  subgraph z1["Entrada"]
    direction TB
    n_api["Solo sistemas autorizados<br/>Con una clave"]
  end
  subgraph z2["Agente"]
    direction TB
    n_ag["Entiende y orienta<br/>LangGraph + AgentCore"]
    n_ia["Escribe la respuesta<br/>Claude + Bedrock"]
  end
  subgraph z3["Lo que consulta"]
    direction TB
    n_pg["Su contenido médico<br/>PostgreSQL + pgvector"]
    n_mem["La plática hasta ahora<br/>DynamoDB"]
  end
  n_chat --> n_api
  n_api --> n_ag
  n_ag --> n_ia
  n_ag --> n_pg
  n_ag --> n_mem
```

- **El chat que ya usan** (La plataforma de la empresa): No hay una app nueva: el asistente se conecta a la que ya existe.
- **Solo sistemas autorizados** (Con una clave): Nadie más puede usar el asistente.
- **Entiende y orienta** (LangGraph + AgentCore): En la segunda fase se movió a una plataforma administrada sin tocar la lógica clínica.
- **Escribe la respuesta** (Claude + Bedrock): Con lo que encontró el agente, no de memoria.
- **Su contenido médico** (PostgreSQL + pgvector): Los documentos de la empresa, buscados por significado.
- **La plática hasta ahora** (DynamoDB): Para que los papás no tengan que repetir.

**Por qué así.** La plataforma y la lógica médica están separadas. Por eso se pudo cambiar una sin volver a validar la otra.

</details>

### Revisión de búsqueda con IA para educación

*Parecido no es lo mismo que relevante · 2025*

**El reto.** Los alumnos recibían respuestas de otra cosa, y la empresa dudaba de si su base de datos aguantaría más usuarios.

**Qué hice**

- Lideré la revisión.
- Medimos por separado cada paso de la respuesta.
- Comparamos tres tipos de base de datos para la búsqueda: relacional con vectores, un buscador y una de grafos.
- Propusimos juntar dos búsquedas, por significado y por palabra exacta, y filtrar por curso antes de buscar.

**Qué se decidió y por qué**

- **Dos búsquedas en lugar de una**: Por significado y por palabra exacta, y después una sola lista.
- **Filtrar antes de buscar**: Por curso, para que no pueda salir un texto parecido de otro tema.

**Qué salió mal y cómo se resolvió**

- **Lo lento no estaba donde creían**: Abrir una conexión nueva por pregunta tardaba más que la búsqueda.

**El resultado.** La base de datos no era lo lento: contestaba en menos de 80 milisegundos. La demora estaba en el arranque, el modelo y abrir una conexión por pregunta. La empresa recibió qué cambiar y por qué.

**Lo que aprendí.** Mide cada paso antes de echarle la culpa a la base de datos.

Hecho con: Amazon Bedrock · Aurora PostgreSQL · pgvector · AWS Lambda

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["La pregunta"]
    direction TB
    n_al["Un alumno pregunta"]
  end
  subgraph z1["Primero, filtrar"]
    direction TB
    n_fil["Solo su curso<br/>AWS Lambda"]
  end
  subgraph z2["Dos búsquedas"]
    direction TB
    n_sig["Por significado<br/>pgvector"]
    n_pal["Por palabra exacta<br/>Índice de texto"]
  end
  subgraph z3["Ordenar"]
    direction TB
    n_mez["Junta las dos listas<br/>RRF"]
  end
  subgraph z4["Respuesta"]
    direction TB
    n_ia["Escribe con lo que encontró<br/>Amazon Bedrock"]
  end
  n_al --> n_fil
  n_fil --> n_sig
  n_fil --> n_pal
  n_sig --> n_mez
  n_pal --> n_mez
  n_mez --> n_ia
```

- **Un alumno pregunta**: Sobre el curso que está tomando.
- **Solo su curso** (AWS Lambda): Buscar en menos documentos es más rápido y evita mezclar temas.
- **Por significado** (pgvector): Encuentra lo parecido. Pero parecido no es lo mismo que relevante.
- **Por palabra exacta** (Índice de texto): Se propuso sumarla: si preguntas por focas, el documento tiene que decir focas.
- **Junta las dos listas** (RRF): Lo que sale arriba en las dos va primero.
- **Escribe con lo que encontró** (Amazon Bedrock): Aquí se iba buena parte del tiempo, no en la base de datos.

**Por qué así.** Se creía que lo lento era la base de datos. Al medir cada paso se vio que era el arranque, el modelo y abrir una conexión por pregunta.

</details>

### De guías aéreas a la aduana

*Un diseño: del PDF al Excel que ya usan · 2026 · Diseño de arquitectura*

**El reto.** Cada aerolínea usa un formato distinto, y un error significa correcciones o multas.

**Qué hice**

- Definí el alcance, la arquitectura, el plan y los costos.
- Junté dos lectores: uno que lee el texto y una IA que entiende qué es cada campo.
- Lo diseñé sin pantalla nueva: llega por correo y sale en Excel, como ya trabajan.
- Agregué una etapa corta al inicio, para decidir con documentos reales si valía la pena seguir.

**Qué se decidió y por qué**

- **Lector de texto más IA**: Los formatos cambian: uno lee y la otra entiende.
- **Vacío antes que adivinado**: En la aduana, un dato inventado cuesta más que uno que falta.
- **Sin pantalla nueva**: El equipo ya trabaja con correo y Excel.

**Qué podía fallar y cómo lo resuelve el diseño**

- **El volumen estaba mal entendido**: Al aclararlo, el costo estimado se duplicó. Desde entonces pido los volúmenes por escrito.

**El resultado.** La arquitectura, el plan y los costos, con una etapa inicial para comprobar con documentos reales qué campos se pueden leer. La meta: pasar de cerca de una hora por vuelo a 10 o 15 minutos.

**Lo que aprendí.** Hay que pedir una muestra de los documentos antes de dibujar nada.

Hecho con: Amazon Textract · Amazon Bedrock · AWS Step Functions · DynamoDB · AWS CDK

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Llega por correo"]
    direction TB
    n_mail["Guías aéreas en PDF<br/>Amazon SES"]
    n_s3["Se guarda el original<br/>Amazon S3"]
  end
  subgraph z1["Lectura"]
    direction TB
    n_ocr["Lee tablas y texto<br/>Amazon Textract"]
    n_ia["Entiende cada campo<br/>Claude + Bedrock"]
  end
  subgraph z2["Revisión"]
    direction TB
    n_val["Reglas y cruces<br/>AWS Lambda"]
    n_db["El estado de cada una<br/>DynamoDB"]
  end
  subgraph z3["Entrega"]
    direction TB
    n_xls["El Excel que ya usan"]
    n_per["Una persona lo presenta"]
  end
  n_mail --> n_s3
  n_s3 --> n_ocr
  n_ocr --> n_ia
  n_ia --> n_val
  n_val --> n_db
  n_db --> n_xls
  n_xls --> n_per
```

- **Guías aéreas en PDF** (Amazon SES): El equipo ya trabaja con correo. No hay una app nueva que aprender.
- **Se guarda el original** (Amazon S3): Cada PDF se liga a su vuelo.
- **Lee tablas y texto** (Amazon Textract): Es lo más caro: cerca de 70 % del costo estimado.
- **Entiende cada campo** (Claude + Bedrock): Contesta con un formato fijo. Si algo no se lee, lo deja vacío.
- **Reglas y cruces** (AWS Lambda): Compara pesos y piezas entre la guía principal y sus partes, y marca lo dudoso.
- **El estado de cada una** (DynamoDB): Por vuelo y por guía.
- **El Excel que ya usan**: Las celdas dudosas llevan un comentario. También se entrega si falta un documento.
- **Una persona lo presenta**: El sistema prepara. Ante la aduana responde la persona.

**Por qué así.** Mejor vacío que adivinado: en la aduana, un dato inventado cuesta más que uno que falta.

</details>

### Lector de licitaciones

*Una propuesta: de horas de lectura a un resumen diario · 2026 · Diseño de arquitectura*

**El reto.** La lectura dependía de un director técnico, y los plazos seguían corriendo mientras tanto.

**Qué hice**

- Participé como consultor de la propuesta.
- Propusimos dos lecturas del mismo documento, para que una atrape los errores de la otra.
- Decidimos no usar agentes ni un buscador de documentos, porque la tarea no los necesitaba.
- Dejamos intacta la automatización que la empresa ya tenía.

**Qué se decidió y por qué**

- **Leer dos veces el mismo documento**: Una herramienta saca el texto y las tablas. La IA ve además la imagen de las primeras páginas y revisa que coincidan.
- **Sin agentes y sin buscador de documentos**: Las preguntas son siempre las mismas. Una petición bien escrita, con sus versiones guardadas, basta y es más fácil de revisar.
- **Lambda, y no contenedores con Fargate**: Por costo. Una herramienta para coordinar pasos entraría solo si creciera el volumen.
- **No tocar lo que ya funcionaba**: La empresa tenía su propia automatización, y el sistema se diseñó a un lado.

**Qué podía fallar y cómo lo resuelve el diseño**

- **Tablas dentro de otras tablas**: Es fácil leerlas mal. Es uno de los errores que busca la segunda lectura.
- **Que una etapa falle y nadie lo note**: Cada etapa tiene una fila aparte para lo que falló, y una alarma.

**El resultado.** Una propuesta de arquitectura con una meta clara: pasar de horas a minutos, con un nivel de precisión acordado con la empresa y dos lecturas de cada documento.

**Lo que aprendí.** No todo necesita un agente. Si basta una petición bien escrita, lo demás es costo.

Hecho con: Amazon Textract · Amazon Bedrock · AWS Lambda · Amazon S3 · Amazon EventBridge · Amazon AppFlow · DynamoDB · Aurora PostgreSQL · Amazon SES · AWS CDK

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Buscar"]
    direction TB
    n_bus["Busca licitaciones nuevas<br/>EventBridge + Lambda"]
    n_doc["Trae los documentos<br/>AppFlow + SharePoint"]
  end
  subgraph z1["Preparar"]
    direction TB
    n_s3["Guarda el original<br/>Amazon S3"]
    n_pdf["Todo a PDF<br/>AWS Lambda"]
  end
  subgraph z2["Leer dos veces"]
    direction TB
    n_ocr["Saca texto y tablas<br/>Amazon Textract"]
    n_ia["Entiende y comprueba<br/>Claude + Bedrock"]
  end
  subgraph z3["Entregar"]
    direction TB
    n_pg["Guarda los datos clave<br/>Aurora PostgreSQL"]
    n_rep["El resumen del día<br/>Amazon SES + Slack"]
  end
  n_bus --> n_s3
  n_doc --> n_s3
  n_s3 --> n_pdf
  n_pdf --> n_ocr
  n_ocr --> n_ia
  n_ia --> n_pg
  n_pg --> n_rep
```

- **Busca licitaciones nuevas** (EventBridge + Lambda): Consulta sola la fuente pública y recuerda las que ya vio.
- **Trae los documentos** (AppFlow + SharePoint): Desde la carpeta donde la empresa ya los guarda.
- **Guarda el original** (Amazon S3): Cifrado y con sus versiones.
- **Todo a PDF** (AWS Lambda): Separa por tipo y convierte los archivos de Word.
- **Saca texto y tablas** (Amazon Textract): Primera lectura: lo que dice el documento, tal cual.
- **Entiende y comprueba** (Claude + Bedrock): Segunda lectura: ve además la imagen de las primeras páginas, ordena los datos y los comprueba.
- **Guarda los datos clave** (Aurora PostgreSQL): Con un registro de cada corrida.
- **El resumen del día** (Amazon SES + Slack): Llega a donde el equipo ya está. No hay una pantalla nueva.

**Por qué así.** Las preguntas sobre una licitación son siempre las mismas. Por eso basta un camino fijo, más barato y más fácil de revisar que un agente.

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

**El resultado.** Es mi puesto actual: un solo diseño guía el trabajo de 6 desarrolladores.

Hecho con: Data Architecture · AWS

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["La necesidad"]
    direction TB
    n_neg["El negocio explica qué necesita"]
  end
  subgraph z1["El diseño"]
    direction TB
    n_dis["Diseña la solución<br/>Arquitectura de datos"]
    n_dec["Cada decisión, por escrito<br/>Con su razón"]
  end
  subgraph z2["El equipo"]
    direction TB
    n_des["6 desarrolladores construyen"]
    n_pai["Colegas en EE. UU. e India"]
  end
  subgraph z3["La revisión"]
    direction TB
    n_rev["Que siga el diseño<br/>AWS"]
  end
  n_neg --> n_dis
  n_dis --> n_dec
  n_dec --> n_des
  n_dec --> n_pai
  n_des --> n_rev
  n_pai --> n_rev
```

- **El negocio explica qué necesita**: Empieza por entender qué decisión o proceso depende de esos datos.
- **Diseña la solución** (Arquitectura de datos): Qué piezas hay, cómo encajan y dónde vive cada dato.
- **Cada decisión, por escrito** (Con su razón): Qué se eligió, qué se descartó y por qué. Así nadie adivina meses después.
- **6 desarrolladores construyen**: También ayuda a construir, y resuelve las dudas del equipo.
- **Colegas en EE. UU. e India**: Con horarios distintos, lo escrito importa todavía más.
- **Que siga el diseño** (AWS): Revisa lo construido antes de avanzar. Si la realidad cambió, se actualiza la decisión.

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

**Qué se decidió y por qué**

- **La historia, en la capa limpia**: A un auditor le sirve el dato entendible y con todos sus cambios, no el archivo crudo.
- **Pagar por consulta en lugar de un almacén**: Había pocos usuarios. La otra opción quedó abierta para cuando crezcan.
- **La que cuesta menos mantener**: Para los documentos recomendé primero la opción más barata. Quedó el conector, porque pide menos cuidado.

**Qué salió mal y cómo se resolvió**

- **No había volúmenes**: En lugar de inventarlos, dejé tres escenarios que se pueden editar.
- **El plan no cabía**: En 20 semanas el equipo pasaba de 100 % de su capacidad. Al cruzar el plan con el documento, quedó en 22.
- **Dos documentos se contradecían**: Entregué un anexo con cada diferencia y el cambio que pedía.

**El resultado.** En 2 semanas la empresa tuvo el diseño, su costo y un plan de 22 semanas para decidir.

**Lo que aprendí.** Cuando cada decisión cita su fuente, los huecos salen a la luz.

Hecho con: AWS · Apache Iceberg · dbt · AWS Lake Formation

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Fuentes"]
    direction TB
    n_apis["Sistemas con API<br/>EventBridge + Lambda"]
    n_cdc["Base operativa<br/>AWS DMS"]
    n_saas["Apps con conector<br/>Amazon AppFlow"]
  end
  subgraph z1["Llegada y bronze"]
    direction TB
    n_land["Tal como llegó<br/>Amazon S3"]
    n_bro["Con estructura<br/>Apache Iceberg"]
  end
  subgraph z2["Silver"]
    direction TB
    n_sil["Limpios y con historia<br/>dbt + Fargate"]
  end
  subgraph z3["Gold"]
    direction TB
    n_gol["Listos para cada proyecto<br/>Modelo en estrella"]
  end
  subgraph z4["Uso"]
    direction TB
    n_ath["Consultas<br/>Amazon Athena"]
    n_bi["Tableros<br/>Power BI"]
  end
  n_apis --> n_land
  n_cdc --> n_land
  n_saas --> n_land
  n_land --> n_bro
  n_bro --> n_sil
  n_sil --> n_gol
  n_gol --> n_ath
  n_ath --> n_bi
```

- **Sistemas con API** (EventBridge + Lambda): Un horario despierta una función pequeña que pide lo nuevo.
- **Base operativa** (AWS DMS): Lee el registro de cambios y no las tablas, así no frena la operación.
- **Apps con conector** (Amazon AppFlow): Para CRM y documentos: menos código que mantener.
- **Tal como llegó** (Amazon S3): El original no se toca. A los 30 días pasa a un almacén más barato.
- **Con estructura** (Apache Iceberg): Permite escribir a la vez y ver cómo estaban los datos en cualquier fecha.
- **Limpios y con historia** (dbt + Fargate): Un modelo por dominio, con pruebas de calidad e historia lista para una auditoría.
- **Listos para cada proyecto** (Modelo en estrella): Tablas pensadas para las preguntas de cada área.
- **Consultas** (Amazon Athena): Con pocos usuarios, pagar por consulta cuesta menos que un almacén siempre prendido.
- **Tableros** (Power BI): Se conectan a las mismas tablas que usan todos.

**Por qué así.** La opción más barata no siempre gana: también cuenta lo que cuesta mantenerla. Cada decisión quedó escrita con lo que se descartó y por qué.

</details>

### Plataforma de ML para imágenes de virus

*Del microscopio al resultado · EY*

**El reto.** Para saber si una muestra tenía virus, el laboratorio la dejaba incubar 7 días como mínimo y después una persona la revisaba en el microscopio y la etiquetaba a mano. La empresa ya tenía modelos de IA que podían leer esas fotos, pero nada los conectaba con el software que el laboratorio usa todos los días.

**Qué hice**

- Dirigí a un equipo de 3 desarrolladores durante unos 8 meses, en 2025.
- Diseñé la arquitectura y toda la solución, en módulos separados.
- Trabajé con el cliente para entender las reglas del laboratorio y convertirlas en pasos.
- Revisé todo el código, los despliegues y que cada parte funcionara.
- También llevé el plan de trabajo y las sesiones, y resolví lo que detenía al equipo.

**Qué se decidió y por qué**

- **Módulos separados**: Recibir fotos, procesarlas y consultar resultados son partes separadas. El modelo puede cambiar sin tocar cómo manda sus fotos el laboratorio.
- **Un enlace temporal para subir cada foto**: Es la forma segura de que un sistema externo suba y lea archivos en S3 por su cuenta. Cada enlace sirve para una sola foto y nosotros controlamos cuándo vence.
- **Una base propia para los resultados**: El laboratorio consulta los resultados muchas veces. Leerlos de una base transaccional es más eficiente que preguntarle a Databricks cada vez.
- **La etiqueta manual junto a la del modelo**: Guardar las dos permite compararlas y saber qué tanto acierta el modelo.

**Qué salió mal y cómo se resolvió**

- **Las reglas del laboratorio todavía no eran pasos**: Cuántos positivos hacen positivo a un cuadrante, y cuántos cuadrantes a un plato. Lo definimos con el cliente y cada regla quedó como un paso del proceso.
- **Una foto puede fallar a medio camino**: Lo que falla se va a una cola aparte (DLQ) y queda anotado en la base, para revisarlo sin detener lo demás.

**El resultado.** El laboratorio puede mandar sus fotos desde el software que ya usa y recibir qué cuadrantes y qué platos salen positivos. El objetivo de todo el proyecto era pasar de 7 días o más a 4. Esa reducción viene de los modelos; mi equipo construyó lo que permite usarlos desde el laboratorio.

**Lo que aprendí.** Tener las reglas bien definidas antes de empezar a construir. Las del laboratorio cambiaron mucho durante el proyecto, y cada cambio obligaba a rehacer trabajo.

Hecho con: AWS · API Gateway · AWS Lambda · Step Functions · EventBridge · Amazon S3 · Amazon RDS · AWS KMS · Terraform · Databricks · Unity Catalog

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Laboratorio"]
    direction TB
    n_lab["Software del laboratorio<br/>Microscopios e inventario"]
  end
  subgraph z1["API Gateway"]
    direction TB
    n_sub["Da permiso para subir<br/>AWS Lambda"]
    n_con["Contesta consultas<br/>AWS Lambda"]
  end
  subgraph z2["Amazon S3"]
    direction TB
    n_img["Fotos de cada plato<br/>Con el ID del plato"]
  end
  subgraph z3["EventBridge"]
    direction TB
    n_evb["Llegó una foto<br/>Evento"]
  end
  subgraph z4["Step Functions"]
    direction TB
    n_pre["Prepara la pregunta<br/>AWS Lambda"]
    n_lla["Llama al modelo<br/>AWS Lambda"]
    n_dlq["Aparta lo que falla<br/>DLQ"]
    n_reg["Aplica las reglas<br/>AWS Lambda"]
  end
  subgraph z5["Databricks"]
    direction TB
    n_mod["Busca el virus<br/>Model endpoints"]
    n_cat["Ordena los datos<br/>Unity Catalog"]
  end
  subgraph z6["Amazon RDS"]
    direction TB
    n_ope["Registro de cada corrida<br/>Corridas y fallas"]
    n_man["Etiqueta manual<br/>Para comparar"]
    n_res["Resultados<br/>Por cuadrante y plato"]
  end
  subgraph z7["Red y seguridad"]
    direction TB
    n_vpc["Red privada compartida<br/>VPC"]
    n_kms["Cifra los datos<br/>AWS KMS"]
  end
  subgraph z8["Despliegue"]
    direction TB
    n_ter["Instala todo<br/>Terraform"]
  end
  n_lab --> n_sub
  n_sub --> n_img
  n_lab --> n_img
  n_img --> n_evb
  n_img --> n_cat
  n_cat --> n_mod
  n_evb --> n_pre
  n_pre --> n_lla
  n_lla --> n_mod
  n_mod --> n_reg
  n_lla --> n_dlq
  n_dlq --> n_ope
  n_reg --> n_res
  n_res --> n_con
  n_con --> n_lab
  n_ter --> n_sub
```

- **Software del laboratorio** (Microscopios e inventario): Maneja los microscopios, toma las fotos y lleva el inventario de las muestras. Manda las fotos y lee los resultados.
- **Da permiso para subir** (AWS Lambda): Crea un enlace temporal para subir una foto. Así la foto va directo a S3 y no pasa por la API.
- **Contesta consultas** (AWS Lambda): Una segunda API, hecha de la misma forma. Entrega los resultados y permite descargar las fotos.
- **Fotos de cada plato** (Con el ID del plato): Son fotos de microscopio de platos con muestras de tejido. De aquí las leen los modelos.
- **Llegó una foto** (Evento): Cuando una foto cae en S3, manda un aviso con el ID del plato. Así se controla qué arranca y para qué foto.
- **Prepara la pregunta** (AWS Lambda): Junta lo que el modelo necesita saber además de la foto: tipo de microscopio, zoom, virus y fecha. Esa lista la definió el equipo de ciencia de datos.
- **Llama al modelo** (AWS Lambda): Hace una llamada por cada foto y espera la respuesta.
- **Aparta lo que falla** (DLQ): Una cola aparte para lo que no se pudo procesar. Lo demás sigue su camino.
- **Aplica las reglas** (AWS Lambda): Cuenta los positivos de cada cuadrante y decide si el cuadrante es positivo. Luego hace lo mismo con el plato completo, y lo etiqueta.
- **Busca el virus** (Model endpoints): El modelo divide la muestra en cuadrantes, como una matriz, se acerca a cada uno y busca señales del virus: partículas, cambios de color. Lo entrenaron los científicos de datos de la empresa.
- **Ordena los datos** (Unity Catalog): Controla qué archivos y datos puede leer cada modelo.
- **Registro de cada corrida** (Corridas y fallas): Qué corrió, qué falló y cuándo. Sirve para vigilar la plataforma.
- **Etiqueta manual** (Para comparar): Lo que decidió una persona sobre la misma muestra. Se guarda junto al resultado del modelo, para compararlos.
- **Resultados** (Por cuadrante y plato): La matriz de cada muestra como tabla, con la etiqueta de cada cuadrante y del plato completo.
- **Red privada compartida** (VPC): Une las cuentas donde viven la aplicación, Databricks y los servidores del laboratorio.
- **Cifra los datos** (AWS KMS): Guarda las llaves con las que se cifran los datos.
- **Instala todo** (Terraform): Toda la infraestructura está escrita como código, así se instala igual cada vez.

**Por qué así.** Recibir, procesar y consultar son partes separadas. El modelo puede cambiar sin tocar cómo manda sus fotos el laboratorio.

</details>

### Punto de venta que funciona sin internet

*Un diseño: la venta nunca espera a la nube · 2026 · Diseño de arquitectura*

**El reto.** Cambiar algo significaba ir tienda por tienda. Y una farmacia no puede dejar de vender porque se cayó internet.

**Qué hice**

- Escribí la arquitectura, la investigación y el plan de migración.
- Puse un servidor local en cada tienda, para que dos cajas no vendan la misma última pieza.
- Diseñé la actualización por grupos: primero una prueba, luego pocas tiendas y después todas.
- Planeé una migración gradual, tienda por tienda, con los dos sistemas trabajando a la vez.

**Qué se decidió y por qué**

- **Un servidor en cada tienda**: El riesgo aceptado: si falla, afecta a toda la tienda. Se compensa con batería y respaldo continuo.
- **La tienda nunca cambia los catálogos**: Así no hay choques al sincronizar.
- **Comprar la facturación y la terminal**: No todo conviene construirlo.

**El resultado.** Una arquitectura, un plan de migración por etapas y una estimación. Siete sesiones con quienes operan el sistema actual corrigieron varios de mis supuestos, y el diseño cambió con ellas.

**Lo que aprendí.** Una sincronización que falla en silencio es peor que una que se detiene.

Hecho con: .NET · SQLite · Litestream · Aurora PostgreSQL · Amazon EventBridge · Apache Iceberg

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["En la tienda"]
    direction TB
    n_caja["Las cajas<br/>Venden sin internet"]
    n_loc["Un servidor local<br/>.NET + SQLite"]
  end
  subgraph z1["Cuando hay conexión"]
    direction TB
    n_pen["Lista de pendientes<br/>En orden"]
    n_bak["Respaldo continuo<br/>Litestream + S3"]
  end
  subgraph z2["Central"]
    direction TB
    n_pg["La base central<br/>Aurora PostgreSQL"]
    n_lago["Reportes<br/>Iceberg + dbt"]
  end
  subgraph z3["Cientos de equipos"]
    direction TB
    n_act["Actualiza por anillos<br/>Intune"]
  end
  n_caja --> n_loc
  n_loc --> n_pen
  n_loc --> n_bak
  n_pen --> n_pg
  n_pg --> n_lago
  n_pg --> n_act
```

- **Las cajas** (Venden sin internet): Una venta nunca espera a la nube.
- **Un servidor local** (.NET + SQLite): Para que dos cajas no vendan la misma última pieza.
- **Lista de pendientes** (En orden): Cada venta se envía cuando vuelve la conexión. Si algo falla, se detiene y avisa.
- **Respaldo continuo** (Litestream + S3): Si se descompone el equipo de la tienda, casi no se pierde nada.
- **La base central** (Aurora PostgreSQL): Los catálogos y precios se cambian solo aquí. Así no hay conflictos.
- **Reportes** (Iceberg + dbt): El análisis no frena la venta.
- **Actualiza por anillos** (Intune): Primero una prueba, luego pocas tiendas y después todas.

**Por qué así.** La nube coordina, pero no autoriza cada venta. Una tienda no puede parar porque se cayó internet.

</details>

### Cierre ordenado de una plataforma

*Respaldar, verificar, apagar y al final borrar · 2026*

**El reto.** Apagar es fácil. Lo difícil es no perder datos, no dejar a las visitas frente a un error y no dejar algo cobrando.

**Qué hice**

- Hice el inventario, el plan, los respaldos, la verificación y las bajas en AWS.
- Pasé los datos a un formato abierto que se consulta sin un servidor prendido.
- Conté las filas de los dos lados, tabla por tabla.
- Quité la infraestructura en orden, con el mismo código que la creó.

**45 / 45** tablas verificadas

**Qué se decidió y por qué**

- **Cambiar la dirección antes de apagar**: Para que ninguna visita se encuentre un error.
- **Quitar con código, no a mano**: A mano, siempre se queda algo prendido.

**Qué salió mal y cómo se resolvió**

- **Apagamos un servidor y apareció otro**: El sistema lo repuso, como estaba diseñado. Hubo que poner en cero la cantidad de servidores.
- **Todo depende de algo**: El sitio leía datos de la base. Eso obligó al orden: primero el sitio, luego los datos y al final la cuenta.

**El resultado.** 45 de 45 tablas coincidieron. El archivo se puede seguir consultando y cuesta unos dólares al mes.

**Lo que aprendí.** La salida se planea desde el inicio: de quién es, quién tiene acceso y en qué formato se entrega.

Hecho con: Terraform · Amazon RDS · Amazon S3 · AWS Glue · Amazon Athena

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Hacer inventario"]
    direction TB
    n_inv["Qué hay y de quién es"]
  end
  subgraph z1["Respaldar"]
    direction TB
    n_cod["El código<br/>Git"]
    n_dat["Los datos<br/>RDS → Parquet"]
  end
  subgraph z2["Verificar"]
    direction TB
    n_cta["Fila por fila<br/>Amazon Athena"]
  end
  subgraph z3["Apagar"]
    direction TB
    n_dns["Primero, las visitas<br/>DNS"]
    n_tf["Después, en orden<br/>Terraform"]
  end
  subgraph z4["Lo que queda"]
    direction TB
    n_ok["Un archivo que se consulta<br/>S3 + Athena"]
  end
  n_inv --> n_cod
  n_cod --> n_dat
  n_dat --> n_cta
  n_cta --> n_dns
  n_dns --> n_tf
  n_tf --> n_ok
```

- **Qué hay y de quién es**: Código, nube, dominio, correo y mensajería.
- **El código** (Git): Copia completa de cada repositorio, verificada antes de entregarla.
- **Los datos** (RDS → Parquet): Pasan a un formato abierto que se sigue consultando sin un servidor prendido.
- **Fila por fila** (Amazon Athena): 45 de 45 tablas coincidieron entre el original y la copia.
- **Primero, las visitas** (DNS): La dirección cambia antes de apagar el servidor, para que nadie vea un error.
- **Después, en orden** (Terraform): De lo que depende a lo que sostiene. Al revés, se rompe.
- **Un archivo que se consulta** (S3 + Athena): Cuesta unos dólares al mes y los datos siguen ahí.

**Por qué así.** Respaldar, verificar, apagar y al final borrar. Todo paso antes del último se puede deshacer.

</details>

### Árbitro del inventario

*Un diseño: no vender dos veces la misma última caja · 2026 · Diseño de arquitectura*

**El reto.** La tienda sabe qué hay en el anaquel, pero la página y WhatsApp se enteran después. En esos segundos, dos personas pueden comprar lo mismo.

**Qué hice**

- Diseñé la solución y tomé las decisiones.
- Separé dos responsabilidades: la tienda decide qué hay físicamente y el árbitro decide qué se puede prometer en línea.
- Hice que WhatsApp y la página le pregunten al árbitro, sin tocar la base de datos.
- Puse a revisión el primer diseño para buscarle fallas, y lo corregí.

**Qué se decidió y por qué**

- **Dos autoridades, cada una de algo distinto**: La tienda tiene la última palabra sobre el anaquel, y el árbitro sobre lo que se promete en línea. Se descartó una copia aparte del inventario para WhatsApp, porque rompía esa garantía.
- **Apartar todo el carrito o nada**: Un carrito a medias deja cajas atoradas. Y como WhatsApp puede repetir un mensaje, cada petición lleva una clave para no contarla dos veces.
- **La reserva lleva su hora de vencimiento**: La base también puede borrar sola lo vencido, pero puede tardar mucho. Por eso se revisa la hora y no el borrado.
- **El pedido, aparte del agente**: Una conversación dura minutos. Un pedido dura horas, con reintentos y cambios de tienda.

**Qué podía fallar y cómo lo resuelve el diseño**

- **El primer diseño se había olvidado de la tienda**: Una revisión que buscaba fallas encontró que nadie había definido cómo se entera la tienda de un pedido y cómo contesta. Se agregó al diseño.
- **Que la caja no esté en el anaquel**: El inventario físico a veces falla. Por eso el «no» de una tienda es parte normal del flujo, y el pedido busca otra.

**El resultado.** Una arquitectura con cada decisión por escrito. Una revisión que le buscaba fallas la mejoró: también define cómo se entera la tienda de un pedido y cómo contesta.

**Lo que aprendí.** Cuando dos sistemas pueden prometer lo mismo, primero decide cuál tiene la última palabra.

Hecho con: SQLite · DynamoDB · DynamoDB Streams · Amazon EventBridge · AWS Lambda · Amazon Bedrock AgentCore

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["La tienda"]
    direction TB
    n_tie["El anaquel manda<br/>SQLite"]
    n_avi["Avisa cada movimiento<br/>Captura de cambios"]
  end
  subgraph z1["La copia"]
    direction TB
    n_act["Actualiza la copia<br/>AWS Lambda"]
    n_vis["Contesta «¿hay?»<br/>DynamoDB"]
  end
  subgraph z2["El árbitro"]
    direction TB
    n_can["WhatsApp y la web piden<br/>AgentCore Gateway"]
    n_arb["Aparta la caja<br/>DynamoDB"]
  end
  subgraph z3["El pedido"]
    direction TB
    n_eve["Avisa que se apartó<br/>EventBridge"]
    n_ped["Busca qué tienda entrega<br/>Servicio de pedidos"]
  end
  n_tie --> n_avi
  n_avi --> n_act
  n_act --> n_vis
  n_vis --> n_arb
  n_can --> n_arb
  n_arb --> n_eve
  n_eve --> n_ped
```

- **El anaquel manda** (SQLite): Cada tienda tiene su propia base. Aquí se decide lo que hay físicamente.
- **Avisa cada movimiento** (Captura de cambios): Cada venta y cada entrada se manda a la nube.
- **Actualiza la copia** (AWS Lambda): La meta era ir menos de 10 segundos atrás.
- **Contesta «¿hay?»** (DynamoDB): Una vista hecha para contestar rápido, sin preguntarle cada vez a la tienda.
- **WhatsApp y la web piden** (AgentCore Gateway): Solo pueden hacer dos cosas: ver si hay y apartar.
- **Aparta la caja** (DynamoDB): Toma lo que hay en la tienda, resta lo ya apartado y deja un colchón.
- **Avisa que se apartó** (EventBridge): El pedido empieza solo cuando se confirma la reserva.
- **Busca qué tienda entrega** (Servicio de pedidos): Sigue cada estado. Si una tienda dice que no, busca otra.

**Por qué así.** Dos sistemas no pueden tener la última palabra sobre lo mismo. La tienda la tiene sobre el anaquel, y el árbitro sobre lo que se promete en línea.

</details>

### Todos los canales, un solo expediente

*Una propuesta: que el cliente no repita su historia · 2025 · Diseño de arquitectura*

**El reto.** Cada canal guardaba su parte de la conversación. Para saber qué había pasado con un cliente, había que buscar en varios lugares.

**Qué hice**

- El equipo propuso un módulo por canal, todos con la misma lógica detrás.
- Hicimos que cada contacto termine en el mismo expediente.
- Dejamos sencillas las llamadas: un menú con las teclas del teléfono, sin un robot que hable.
- Preparamos una versión más simple, sin el buscador, para bajar el costo.

**Qué se decidió y por qué**

- **Un módulo por canal, con lógica común**: Cada canal tiene su forma de hablar. Lo que se hace con el caso es igual para todos.
- **Llamadas con un menú de teclas**: Se dejó fuera un robot que hable. El menú es más sencillo, y la grabación se guarda.
- **Una versión sin el buscador**: Para empezar con menos costo.

**Qué podía fallar y cómo lo resuelve el diseño**

- **Que el cliente repita su historia**: Todos los canales escriben en el mismo expediente, así que quien contesta ve lo anterior.
- **El costo de buscar en documentos**: El buscador se planeó como una parte que se puede quitar, sin perder los canales ni el expediente.

**El resultado.** Una propuesta de arquitectura donde cualquier contacto, venga del canal que venga, termina en el mismo expediente. El buscador de documentos, que es lo más caro, se puede agregar después.

**Lo que aprendí.** Sumar canales es fácil. Lo que importa es que todos escriban en el mismo lugar.

Hecho con: Amazon Connect · Amazon Lex · Amazon Bedrock · Amazon Kendra · Amazon OpenSearch · Amazon SES · Salesforce · DynamoDB

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Por dónde llegan"]
    direction TB
    n_wa["WhatsApp<br/>Twilio + Amazon Lex"]
    n_voz["Llamadas<br/>Amazon Connect"]
    n_mail["Correo y página<br/>Amazon SES + API Gateway"]
  end
  subgraph z1["Una lógica"]
    direction TB
    n_log["Decide qué hacer<br/>AWS Lambda"]
    n_ia["Prepara la respuesta<br/>Bedrock + buscador"]
  end
  subgraph z2["Un solo caso"]
    direction TB
    n_crm["El expediente completo<br/>Salesforce"]
    n_est["En qué va cada uno<br/>DynamoDB"]
  end
  subgraph z3["La atención"]
    direction TB
    n_per["Ve todo"]
  end
  n_wa --> n_log
  n_voz --> n_log
  n_mail --> n_log
  n_log --> n_ia
  n_log --> n_crm
  n_crm --> n_est
  n_crm --> n_per
```

- **WhatsApp** (Twilio + Amazon Lex): Entiende qué quiere la persona antes de pasarlo.
- **Llamadas** (Amazon Connect): Un menú con las teclas del teléfono. La grabación se guarda.
- **Correo y página** (Amazon SES + API Gateway): Cada correo o formulario también abre o continúa un caso.
- **Decide qué hacer** (AWS Lambda): Las reglas se escriben una vez, para todos los canales.
- **Prepara la respuesta** (Bedrock + buscador): Busca en los documentos de la empresa antes de escribir.
- **El expediente completo** (Salesforce): Toda la historia del cliente, venga de donde venga.
- **En qué va cada uno** (DynamoDB): El estado de cada conversación.
- **Ve todo**: Quien atiende ya sabe qué pasó antes.

**Por qué así.** Cada canal tiene su puerta, pero el expediente es uno solo. Así se suma un canal nuevo sin volver a partir la historia.

</details>

## Ingeniería de datos

Juntar los datos, limpiarlos y que se pueda confiar en ellos.

### Pipeline de estudios clínicos USDM

*Estudios clínicos en un solo modelo estándar · EY*

**El reto.** Una empresa con muchos estudios clínicos recibía sus datos de un servicio externo y los guardaba en tablas propias. Esas tablas no tenían documentación ni seguían un estándar de la industria, y una parte de la información solo estaba en PDF. Compartir un estudio pedía explicar primero cómo leerlo.

**Qué hice**

- Llevé el mapeo durante meses, junto con una persona del negocio: de dónde sale cada dato del estándar y qué regla le toca.
- Diseñé un simulador que mostraba los archivos y las tablas que íbamos a obtener, antes de construir el proceso final.
- Diseñé la arquitectura de datos y el modelo nuevo, basado en USDM.
- Construí el proceso diario: lee, transforma, revisa y entrega cada estudio.
- Lo llevé a producción con Jenkins, con sus permisos y librerías.

**Qué se decidió y por qué**

- **Un modelo nuevo, y no un parche al anterior**: Las tablas anteriores no se pensaron alrededor de un estándar. El modelo nuevo sigue USDM desde el inicio y del anterior solo toma los datos.
- **Simular antes de construir**: Con un modelo tan grande, es difícil acordar algo que nadie puede ver. El simulador producía archivos JSON y tablas en Excel, y sobre eso se revisaban las reglas.
- **Un constructor por entidad**: Cada parte del estándar tiene sus reglas y sus versiones. Se puede corregir y probar sin tocar las demás.
- **Procesar solo lo que toca**: Una tabla maestra dice qué estudios se están manejando. Sin ella, cada corrida tendría que construir o actualizar todo.
- **Dos entregas con el mismo contenido**: El archivo JSON sirve para compartir con otros sistemas. Las tablas sirven para consultar.

**Qué salió mal y cómo se resolvió**

- **Las tablas anteriores no tenían documentación**: Fuimos campo por campo, con una persona del negocio, hasta saber qué significaba cada uno y qué lugar le tocaba en el estándar.
- **La misma idea venía escrita de muchas formas**: Un estudio puede correr en un país, una región o todo el mundo, y cada uno tiene su código oficial. Armé tablas de consulta que traducen cada valor: lugares, visitas, grupos, condiciones y tipos de medicamento.
- **Las reglas cambiaban en el camino**: El mapeo tomó meses y cada revisión movía algo. Diseñé un control de versiones de los cambios, para saber siempre qué regla estaba vigente.

**El resultado.** Los estudios ahora viven en un solo modelo estándar que se actualiza solo. Se pueden compartir dentro y fuera de la empresa, y quien los recibe puede entender la información completa.

**Lo que aprendí.** Acordaría desde el primer día una sola forma de escribir el mapeo. El nuestro empezó en Excel, pasó a Markdown y terminó como código con versiones. El código debió llegar antes.

Hecho con: CDISC USDM · Apache Airflow · Python · AWS · Amazon EMR · Amazon S3 · Amazon Redshift · Jenkins

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Despliegue"]
    direction TB
    n_jen["Instala cada versión<br/>Jenkins"]
  end
  subgraph z1["Servicio externo"]
    direction TB
    n_api["Entrega los estudios<br/>API"]
  end
  subgraph z2["Apache Airflow"]
    direction TB
    n_dag["Proceso nuevo<br/>Corre cada día"]
    n_ant["Proceso anterior<br/>Pide datos a la API"]
  end
  subgraph z3["Tablas de apoyo"]
    direction TB
    n_ctl["Tablas de control<br/>Estudios, calendario y corridas"]
    n_cod["Códigos oficiales<br/>CDISC"]
  end
  subgraph z4["Amazon S3"]
    direction TB
    n_pdf["Los PDF del estudio<br/>Documentos"]
    n_jsn["Un archivo para compartir<br/>JSON de USDM"]
  end
  subgraph z5["Amazon EMR"]
    direction TB
    n_ele["Elige los estudios<br/>Python"]
    n_lee["Lee cada PDF<br/>Librerías de PDF de Python"]
    n_bld["Construye cada entidad<br/>Un constructor por entidad"]
    n_cal["Revisa los datos<br/>Reglas de calidad"]
    n_ent["Entrega el estudio<br/>Archivo y tablas"]
  end
  subgraph z6["Amazon Redshift"]
    direction TB
    n_leg["Modelo anterior<br/>Tablas sin el estándar"]
    n_tab["Modelo nuevo de USDM<br/>Más de 100 tablas"]
  end
  n_jen --> n_dag
  n_api --> n_ant
  n_ant --> n_leg
  n_dag --> n_ele
  n_ctl --> n_ele
  n_ele --> n_lee
  n_pdf --> n_lee
  n_lee --> n_bld
  n_leg --> n_bld
  n_cod --> n_bld
  n_bld --> n_cal
  n_cal --> n_ent
  n_ent --> n_jsn
  n_ent --> n_tab
```

- **Instala cada versión** (Jenkins): Arma cada versión del trabajo con sus variables de entrada, sus librerías y los permisos que necesita sobre S3 y Redshift.
- **Entrega los estudios** (API): Un servicio fuera de la empresa entregaba los datos de cada estudio, y sus cambios, con su propia estructura.
- **Proceso nuevo** (Corre cada día): Arranca el trabajo en EMR y cuida el orden: elegir, leer, construir, revisar y entregar.
- **Proceso anterior** (Pide datos a la API): Le pide los datos al servicio externo y llena las tablas anteriores. De ahí lee el proceso nuevo.
- **Tablas de control** (Estudios, calendario y corridas): Guardan la lista de estudios, el calendario y el registro de cada corrida. Así no se reconstruye todo cada vez.
- **Códigos oficiales** (CDISC): Tablas de consulta que convierten un país, una visita o un tipo de medicamento en su código del estándar.
- **Los PDF del estudio** (Documentos): Los documentos que describen cada estudio para personas. Una parte de la información solo está aquí.
- **Un archivo para compartir** (JSON de USDM): El estudio completo en el formato estándar, para que otro sistema lo lea.
- **Elige los estudios** (Python): Consulta las tablas de control para saber qué estudios tocan en esta corrida.
- **Lee cada PDF** (Librerías de PDF de Python): Encuentra la sección que necesita y convierte las tablas del documento en datos.
- **Construye cada entidad** (Un constructor por entidad): Junta lo que salió del PDF con el modelo anterior. Cada constructor sabe de dónde salen sus datos, qué reglas le tocan y qué código oficial necesita.
- **Revisa los datos** (Reglas de calidad): Comprueba que los datos sean consistentes y cumplan las reglas del negocio. Si falta un dato, se queda vacío y se reporta.
- **Entrega el estudio** (Archivo y tablas): Escribe el mismo estudio en dos lugares: un archivo en S3 para compartirlo y las tablas del modelo nuevo en Redshift para consultarlo.
- **Modelo anterior** (Tablas sin el estándar): Las tablas que llena el proceso anterior. No tenían documentación ni seguían el estándar, pero ahí estaban los datos.
- **Modelo nuevo de USDM** (Más de 100 tablas): El modelo nuevo, basado por completo en el estándar. Se llena con el anterior y con los PDF.

**Por qué así.** El estándar está organizado por entidades, y el proceso también. Cada entidad tiene su constructor: si cambia una regla, se cambia una parte y no todo el proceso.

</details>

### Lakehouse de medidores inteligentes

*De una lectura cada 5 minutos al consumo de cada día · EY*

**El reto.** Cada medidor manda un valor suelto cada 5 minutos, y no todos significan lo mismo: hay casas que solo consumen y otras, con paneles solares, que también le entregan energía a la red. Los procesos que había perdían información, tardaban mucho y sumaban con reglas que no eran las del negocio. Sin las sumas correctas por hora y por día, no se podían calcular bien los cobros.

**Qué hice**

- Fui parte de un equipo de ingenieros de datos, y diseñé el pipeline nuevo completo.
- Entendí las reglas del negocio y las convertí en agregaciones, con Spark SQL y PySpark.
- Organicé los datos en capas: raw, bronze, silver y gold.
- Cambié cálculos lentos por window functions, que aprovechan el procesamiento en paralelo de Spark.
- Mientras se construía el nuevo, rastreé los datos perdidos del anterior, capa por capa.
- También participé en las salidas a producción de noche, con GitLab, y en mover datos a las tablas nuevas.

**Qué se decidió y por qué**

- **Primero guardar todo, y limpiar después**: La capa raw recibe cada archivo sin revisar si está repetido. Si algo no cuadra después, ahí está el original para comparar.
- **La hora de la lectura es parte del identificador**: Un mismo medidor no puede tener dos lecturas en el mismo momento. Con el medidor, el contrato y la hora, cada lectura es única.
- **Sumar por pasos**: De 5 a 15 minutos, de 15 minutos a la hora y de la hora al día. Cada capa parte de una que ya se revisó.

**Qué salió mal y cómo se resolvió**

- **Una tabla con 3 mil millones de filas**: La capa raw era pesada y difícil de mantener. Bronze guarda solo las lecturas únicas, y así las capas que siguen trabajan con menos datos.
- **Casas que también producen energía**: Sus medidores miden en dos sentidos. Una de las muchas reglas separa lo que toman de la red y lo que le entregan.
- **Cambiar un pipeline que se está usando**: Los cambios salían a producción de noche con GitLab, y los datos se movían a las tablas nuevas.

**El resultado.** El pipeline nuevo quedó en producción y bajaron mucho los tickets por datos incorrectos. El negocio recibió sus sumas por hora y por día para sus tableros y para calcular cobros. Al terminar me nombraron MVP del proyecto.

**Lo que aprendí.** Entender qué significa cada lectura antes de sumarla. Si la regla está mal, la suma sale mal aunque el proceso sea rápido.

Hecho con: Databricks · Auto Loader · Spark SQL · PySpark · Delta Lake · Amazon S3 · GitLab

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Red eléctrica"]
    direction TB
    n_med["Medidores de consumo<br/>Cada 5 minutos"]
    n_sol["Medidores con panel solar<br/>En dos sentidos"]
  end
  subgraph z1["Amazon S3"]
    direction TB
    n_s3["Archivos con lecturas<br/>CSV"]
  end
  subgraph z2["Raw"]
    direction TB
    n_auto["Toma cada archivo nuevo<br/>Auto Loader · cada 4 horas"]
    n_raw["Guarda todo<br/>3 mil millones de filas"]
  end
  subgraph z3["Bronze"]
    direction TB
    n_uni["Deja una por momento<br/>Merge · upsert"]
    n_b5["Lecturas únicas<br/>Cada 5 minutos"]
  end
  subgraph z4["Silver"]
    direction TB
    n_q15["Junta cada 3 lecturas<br/>Window functions"]
    n_t15["Consumo<br/>Cada 15 minutos"]
  end
  subgraph z5["Gold"]
    direction TB
    n_hyd["Suma por hora y día<br/>Spark SQL · PySpark"]
    n_gol["Consumo final<br/>Por hora y por día"]
  end
  subgraph z6["Control"]
    direction TB
    n_job["Corre cada capa<br/>Databricks Jobs"]
    n_rev["Busca lo que no cuadra<br/>Capa por capa"]
    n_reg["Reglas del negocio<br/>Por tipo de medidor"]
  end
  subgraph z7["GitLab"]
    direction TB
    n_git["Publica los cambios<br/>De noche"]
  end
  subgraph z8["Negocio"]
    direction TB
    n_cob["Calcula los cobros<br/>Con el consumo real"]
    n_tab["Toma decisiones<br/>Tableros"]
  end
  n_med --> n_s3
  n_sol --> n_s3
  n_s3 --> n_auto
  n_auto --> n_raw
  n_raw --> n_uni
  n_uni --> n_b5
  n_b5 --> n_q15
  n_q15 --> n_t15
  n_t15 --> n_hyd
  n_hyd --> n_gol
  n_gol --> n_cob
  n_gol --> n_tab
  n_job --> n_auto
  n_rev --> n_raw
  n_rev --> n_uni
  n_reg --> n_q15
  n_reg --> n_hyd
  n_git --> n_job
```

- **Medidores de consumo** (Cada 5 minutos): Miden lo que cada casa toma de la red.
- **Medidores con panel solar** (En dos sentidos): Miden lo que la casa toma de la red y también lo que sus paneles le entregan.
- **Archivos con lecturas** (CSV): El software de la compañía junta las lecturas y las deja aquí. Es la zona de llegada.
- **Toma cada archivo nuevo** (Auto Loader · cada 4 horas): Es semi-streaming: cada 4 horas toma solo los archivos nuevos, y lleva el control de los que ya se cargaron.
- **Guarda todo** (3 mil millones de filas): Cada lectura se agrega como llegó, sin revisar si está repetida.
- **Deja una por momento** (Merge · upsert): El medidor, el contrato y la hora identifican cada lectura. Si ya existe se actualiza, y si es nueva se agrega.
- **Lecturas únicas** (Cada 5 minutos): El detalle de cada medidor, sin nada repetido. De aquí parten las sumas.
- **Junta cada 3 lecturas** (Window functions): Toma las lecturas en orden de tiempo y las convierte en consumo, con las reglas del negocio.
- **Consumo** (Cada 15 minutos): También se carga con upsert, así una corrección no duplica nada.
- **Suma por hora y día** (Spark SQL · PySpark): Pasa de 15 minutos a la hora, y de la hora al día.
- **Consumo final** (Por hora y por día): Las tablas que usa el negocio.
- **Corre cada capa** (Databricks Jobs): Los jobs arrancan cada capa.
- **Busca lo que no cuadra** (Capa por capa): Cuando una suma no cuadra, se compara tabla por tabla hasta encontrar la causa. La corrección se hace en raw o en bronze.
- **Reglas del negocio** (Por tipo de medidor): Dicen qué significa cada lectura y cómo se suma.
- **Publica los cambios** (De noche): El código y los jobs pasan a producción desde GitLab, de noche.
- **Calcula los cobros** (Con el consumo real): Los cobros se calculan con el consumo por hora y por día.
- **Toma decisiones** (Tableros): Los tableros leen la capa gold.

**Por qué así.** Cada capa parte de una que ya se revisó. Si una suma no cuadra, se puede regresar paso a paso hasta la lectura original.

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

**El resultado.** Una plataforma nueva con números idénticos.

Hecho con: Azure Databricks · PySpark · Unity Catalog · Azure Data Factory

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Arranque"]
    direction TB
    n_adf["Cada carga arranca sola<br/>Azure Data Factory"]
  end
  subgraph z1["Orquestador"]
    direction TB
    n_orq["Un proceso para todos los mercados<br/>Databricks"]
    n_cfg["Los ajustes de cada mercado<br/>Metadatos"]
  end
  subgraph z2["Capas"]
    direction TB
    n_sil["Datos limpios<br/>Silver · PySpark"]
    n_gol["Listos para finanzas<br/>Gold · PySpark"]
  end
  subgraph z3["Validación"]
    direction TB
    n_ab["Antes y después, comparados<br/>Validación A/B"]
  end
  subgraph z4["Resultado"]
    direction TB
    n_ok["Números idénticos"]
  end
  n_adf --> n_orq
  n_cfg --> n_orq
  n_orq --> n_sil
  n_sil --> n_gol
  n_gol --> n_ab
  n_ab --> n_ok
```

- **Cada carga arranca sola** (Azure Data Factory): Arranca la carga y le pasa sus ajustes.
- **Un proceso para todos los mercados** (Databricks): Lee qué correr y en qué orden. Un proceso hace el trabajo de muchos a la medida.
- **Los ajustes de cada mercado** (Metadatos): Un mercado nuevo es una configuración nueva, no código nuevo.
- **Datos limpios** (Silver · PySpark): Los mismos nombres y formatos para todos los mercados.
- **Listos para finanzas** (Gold · PySpark): Ventas, costo de ventas y gastos operativos. La conciliación de silver a gold fue la parte de Tomás.
- **Antes y después, comparados** (Validación A/B): El proceso de antes y el nuevo corren con los mismos datos, y cada diferencia se explica.
- **Números idénticos**: Solo entonces se apaga el de antes.

**Por qué así.** Un solo juego de pasos lee los ajustes de cada mercado, así no hay código a la medida para cada uno.

</details>

### Plataforma de datos para contact center

*Todas las campañas, con los mismos números · 2026*

**El reto.** No había un solo lugar para los datos, y un intento anterior se había detenido por su costo.

**Qué hice**

- Lideré el proyecto. El código lo escribió el equipo.
- Elegimos servicios que se pagan por uso, en lugar de un almacén siempre prendido.
- Copiamos solo lo que cambia en cada base, en lugar de volver a cargar todo.
- Generamos los tableros con código, para que todos salgan iguales.

**Qué se decidió y por qué**

- **Dos veces al día, no en tiempo real**: Bastaba para llevar la operación, y cuesta mucho menos.
- **Tablas que aceptan cambios**: Una llamada se corrige o se borra en su origen, y aquí también.
- **Avanzar solo si terminó bien**: Si un lote falla, se repite. No se pierde nada.

**Qué salió mal y cómo se resolvió**

- **Un proceso decía «éxito» sin haber escrito nada**: Ahora distingue «no pude leer» de «venía vacío».
- **Dos tableros se quedaron sin datos**: Por una regla de seguridad que también aplicaba a quien no tenía etiqueta. Se regresó y se cambió la forma de filtrar.
- **Miles de archivos pequeños**: Leerlos uno por uno era lento. Se agruparon en lotes más grandes.
- **Dos definiciones de «contactado»**: El negocio lo tiene que definir antes que el código. Se acordó y quedó escrito en un solo lugar.

**El resultado.** Los seis hitos se entregaron y se aceptaron. Antes de cambiar, comparamos los números celda por celda con el reporte que ya usaban.

**Lo que aprendí.** Un proceso que dice «éxito» puede no haber escrito nada. Hay que revisar el dato, no solo el estado.

Hecho con: AWS DMS · AWS Glue · PySpark · Apache Iceberg · Amazon Athena · Amazon QuickSight · Terraform

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Cuatro fuentes"]
    direction TB
    n_pg["Llamadas y campañas<br/>Aurora PostgreSQL"]
    n_doc["La actividad de los agentes<br/>DocumentDB"]
  end
  subgraph z1["Solo los cambios"]
    direction TB
    n_dms["Copia una vez y luego lo que cambia<br/>AWS DMS"]
    n_raw["Tal como llegó<br/>Amazon S3"]
  end
  subgraph z2["Dos veces al día"]
    direction TB
    n_glue["Une sin duplicar<br/>Glue + PySpark"]
    n_ice["Tablas confiables<br/>Apache Iceberg"]
  end
  subgraph z3["Para decidir"]
    direction TB
    n_ath["Las reglas, en un lugar<br/>Amazon Athena"]
    n_qs["Un tablero por cliente<br/>QuickSight"]
  end
  n_pg --> n_dms
  n_doc --> n_dms
  n_dms --> n_raw
  n_raw --> n_glue
  n_glue --> n_ice
  n_ice --> n_ath
  n_ath --> n_qs
```

- **Llamadas y campañas** (Aurora PostgreSQL): Tres bases, con un espacio para cada cliente.
- **La actividad de los agentes** (DocumentDB): Minuto a minuto, en otro tipo de base.
- **Copia una vez y luego lo que cambia** (AWS DMS): Lee el registro de cambios, así no frena las llamadas.
- **Tal como llegó** (Amazon S3): El original se guarda por si hay que rehacer algo.
- **Une sin duplicar** (Glue + PySpark): Avanza solo si todo se escribió bien. Si falla, ese lote se repite y no se pierde nada.
- **Tablas confiables** (Apache Iceberg): Aceptan altas, cambios y bajas.
- **Las reglas, en un lugar** (Amazon Athena): Qué cuenta como «llamada contestada» se define una sola vez.
- **Un tablero por cliente** (QuickSight): Generados con código, unos 100 cálculos cada uno. No a mano.

**Por qué así.** Un almacén siempre prendido ya se había cancelado por su costo. Este solo se paga cuando corre.

</details>

### Automatización de datos del mercado eléctrico

*Datos que se juntan solos · Bravos Energía*

**El reto.** El mercado publica cada día ofertas, precios y estados de cuenta. Bajarlos a mano quita tiempo y se presta a errores.

**Qué hice**

- Construí bots que entran al sistema del mercado a ciertas horas y descargan la información.
- Cuidé la base de datos donde se guarda, con su historia.
- Escribí las reglas que unen el mercado con la operación de la empresa.
- Automaticé reportes, documentos y facturación desde esa misma base.

**Qué se decidió y por qué**

- **Una base propia, y no solo archivos**: Da historia, y con historia se puede reportar y pronosticar.

**El resultado.** Los reportes diarios, semanales y mensuales salían del mismo lugar, y esa historia alimentó a los pronósticos.

Hecho con: Python · SQL

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["A su hora"]
    direction TB
    n_bot["Los bots entran<br/>Python"]
    n_sim["El sistema del mercado<br/>Ofertas y precios"]
  end
  subgraph z1["Orden"]
    direction TB
    n_sql["Se guarda la historia<br/>SQL Server"]
    n_tsql["Las reglas, junto al dato<br/>T-SQL"]
  end
  subgraph z2["Lo que sale solo"]
    direction TB
    n_rep["Reportes<br/>Diarios, semanales y mensuales"]
    n_doc["Documentos y facturación"]
    n_mod["Pronósticos<br/>Python + R"]
  end
  n_bot --> n_sim
  n_sim --> n_sql
  n_sql --> n_tsql
  n_tsql --> n_rep
  n_tsql --> n_doc
  n_tsql --> n_mod
```

- **Los bots entran** (Python): A ciertas horas, sin que nadie tenga que acordarse.
- **El sistema del mercado** (Ofertas y precios): Donde se publica cada día la información del mercado eléctrico de México.
- **Se guarda la historia** (SQL Server): El mercado publica el día. La base guarda todos.
- **Las reglas, junto al dato** (T-SQL): Unen lo que viene del mercado con la operación de la empresa.
- **Reportes** (Diarios, semanales y mensuales): Para las empresas que participan en el mercado.
- **Documentos y facturación**: Se llenan con lo que ya está en la base.
- **Pronósticos** (Python + R): Aprenden de la misma historia.

**Por qué así.** Con historia propia, el mismo dato sirve para reportes, facturación y pronósticos. Si solo se descargara, se perdería al día siguiente.

</details>

### Una sola versión de la verdad

*Una propuesta: que el reporte y el tablero coincidan · 2026 · Diseño de arquitectura*

**El reto.** El reporte y el tablero salían de dos sistemas distintos, y había dos fechas que se podían tomar como la oficial.

**Qué hice**

- El equipo buscó las causas antes de proponer la solución.
- Propusimos una sola versión final de los datos para el reporte y para el tablero.
- Agregamos reglas de calidad que revisan los datos, y avisos cuando algo no cuadra.
- Elegimos completar la plataforma que ya existía, sin rehacerla.

**Qué se decidió y por qué**

- **Una sola fuente para los dos**: Corregir por separado el reporte y el tablero dejaba el mismo problema para después.
- **Una sola fecha oficial**: Había dos. Con fechas distintas, dos totales correctos no coinciden.
- **Completar, y no rehacer**: La plataforma ya existía. Se agregó lo que faltaba.
- **No prometer tiempo real**: En cada tabla se decide si conviene una copia guardada o consultar directo.

**Qué podía fallar y cómo lo resuelve el diseño**

- **Cada cliente tiene campos distintos**: Si uno cambia el nombre de un campo, el tablero sale con huecos. Las reglas propuestas revisan esas uniones y avisan al equipo antes de que el cliente lo note.
- **No había dónde probar**: No existía un ambiente de desarrollo. Por eso el plan solo suma a la plataforma, sin rehacerla, y prueba cada regla primero en una parte pequeña de los datos.

**El resultado.** Una propuesta en 12 hitos para que el reporte y el tablero lean la misma tabla. La meta: actualizar lo crítico cada 15 minutos, y no una vez por noche.

**Lo que aprendí.** Si dos reportes calculan lo mismo por separado, tarde o temprano van a decir cosas distintas.

Hecho con: AWS Glue · Glue Data Quality · Amazon Athena · AWS Lambda · Amazon API Gateway · Amazon S3 · Amazon QuickSight · Amazon CloudWatch

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Los datos"]
    direction TB
    n_raw["Como llegan<br/>Amazon S3"]
    n_lim["Limpios<br/>AWS Glue"]
  end
  subgraph z1["Una sola fuente"]
    direction TB
    n_oro["La versión oficial<br/>AWS Glue"]
    n_cal["Revisa la calidad<br/>Glue Data Quality"]
  end
  subgraph z2["Dos salidas"]
    direction TB
    n_rep["El reporte<br/>API Gateway + Athena"]
    n_tab["El tablero<br/>QuickSight"]
  end
  subgraph z3["El cliente"]
    direction TB
    n_cli["Ve el mismo número"]
  end
  n_raw --> n_lim
  n_lim --> n_oro
  n_oro --> n_cal
  n_cal --> n_rep
  n_cal --> n_tab
  n_rep --> n_cli
  n_tab --> n_cli
```

- **Como llegan** (Amazon S3): Se guarda el original, para poder volver a él.
- **Limpios** (AWS Glue): Se corrigen los formatos antes de calcular algo.
- **La versión oficial** (AWS Glue): Aquí se calculan los totales una vez, con una sola fecha oficial.
- **Revisa la calidad** (Glue Data Quality): Las reglas revisan los datos y dejan un registro que se puede consultar.
- **El reporte** (API Gateway + Athena): Consulta la versión oficial y entrega el archivo con un enlace temporal.
- **El tablero** (QuickSight): Usa la misma versión y actualiza solo lo nuevo.
- **Ve el mismo número**: En el archivo y en la pantalla.

**Por qué así.** Dos reportes que calculan por separado terminan sin coincidir. Si el total se calcula una vez, no hay nada que conciliar.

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

**Qué se decidió y por qué**

- **Datos en movimiento, no por archivos**: La persona está esperando. El límite era de 10 minutos.
- **Dos caminos separados**: Uno para una sola persona y otro para listas grandes: tienen tiempos distintos.
- **Cobrar aparte de calificar**: Si la facturación tarda, la respuesta no espera.
- **Guardar también el dato original**: Si cambia el modelo, se puede volver a calcular.

**Qué salió mal y cómo se resolvió**

- **Cómputo casi al instante**: Lo difícil era tenerlo dentro del límite. Se resolvió con entrada por eventos y máquinas que crecen solas.
- **Datos muy delicados**: Van cifrados desde el teléfono y se quedan cifrados.

**El resultado.** Una calificación en tiempo real para personas sin historial de crédito.

Hecho con: Amazon Kinesis · AWS Lambda · Amazon SageMaker · AWS Glue

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["La persona"]
    direction TB
    n_tel["Comparte datos del teléfono<br/>Con su permiso"]
  end
  subgraph z1["Entrada"]
    direction TB
    n_api["Revisa quién llama<br/>Gestor de APIs"]
    n_kin["Recibe conforme llega<br/>Amazon Kinesis"]
  end
  subgraph z2["Preparación"]
    direction TB
    n_glue["Convierte datos en señales<br/>Lambda + AWS Glue"]
    n_s3["Guarda crudo y limpio<br/>Amazon S3"]
  end
  subgraph z3["Calificar y mejorar"]
    direction TB
    n_sm["El modelo califica<br/>Amazon SageMaker"]
    n_cola["El cobro, aparte<br/>Amazon SQS"]
    n_lake["Historia para mejorar<br/>Databricks"]
  end
  subgraph z4["Uso"]
    direction TB
    n_ins["La institución consulta<br/>Una o muchas"]
  end
  n_tel --> n_api
  n_api --> n_kin
  n_kin --> n_glue
  n_glue --> n_s3
  n_s3 --> n_sm
  n_sm --> n_cola
  n_sm --> n_ins
  n_s3 --> n_lake
```

- **Comparte datos del teléfono** (Con su permiso): La persona instala una app y lo autoriza. Los datos salen del teléfono ya cifrados.
- **Revisa quién llama** (Gestor de APIs): Solo entran las instituciones y apps registradas.
- **Recibe conforme llega** (Amazon Kinesis): Se diseñó para cientos de solicitudes por segundo, porque la persona está esperando.
- **Convierte datos en señales** (Lambda + AWS Glue): Una lista de apps no dice nada. El tipo de apps sí.
- **Guarda crudo y limpio** (Amazon S3): Con el dato crudo se puede recalcular si cambia el modelo.
- **El modelo califica** (Amazon SageMaker): Crece solo cuando hay más solicitudes.
- **El cobro, aparte** (Amazon SQS): Cobrar nunca retrasa la respuesta.
- **Historia para mejorar** (Databricks): Una copia va a otra cuenta para probar el modelo con datos pasados.
- **La institución consulta** (Una o muchas): Una persona a la vez, o un archivo con muchas.

**Por qué así.** La persona está sentada con un ejecutivo: el límite era de 10 minutos. Por eso todo se mueve conforme llega y no por lotes.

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

**Qué se decidió y por qué**

- **Una copia del producto real**: Con su código y sus prompts. Probar el modelo solo dice poco de cómo le irá en el producto.
- **Dos rondas**: 40 conversaciones para los cinco y 700 para los finalistas: solo se gasta donde hay duda.
- **Medir aciertos y fallas por separado**: Un solo promedio escondía que el modelo más barato detectaba menos errores.

**Qué salió mal y cómo se resolvió**

- **Los tiempos salían inflados**: El límite de peticiones a la vez se aplicaba en el lugar equivocado. Se corrigió y se volvió a medir.
- **El producto cambiaba de modelo sin avisar**: Tras tres fallas saltaba a otro. En la prueba se apagó, y lo reportamos.
- **La primera cifra de ahorro era muy optimista**: Incluía el consumo de otro producto. La corregimos antes de entregar.

**El resultado.** El ganador costó 54 % menos y tardó 7.8 segundos en lugar de 13.9. Como detectó menos errores, recomendamos correrlo en paralelo con el actual antes de cambiar.

**Lo que aprendí.** Las pruebas chicas esconden diferencias grandes.

Hecho con: Amazon Bedrock

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["La muestra"]
    direction TB
    n_conv["Conversaciones reales<br/>700 al azar"]
  end
  subgraph z1["El espejo"]
    direction TB
    n_rep["Una copia del producto<br/>Mismo código, mismos prompts"]
  end
  subgraph z2["Cinco modelos"]
    direction TB
    n_gpt["El actual<br/>GPT-4o mini"]
    n_nova["Los candidatos<br/>Nova Micro · Lite · Pro"]
    n_son["El techo de calidad<br/>Claude Sonnet"]
  end
  subgraph z3["La medición"]
    direction TB
    n_juez["Etiquetas a ciegas<br/>Sin saber qué modelo"]
    n_f1["Aciertos y fallas, por separado<br/>F1 por clase"]
  end
  subgraph z4["La decisión"]
    direction TB
    n_ok["Costo, velocidad y calidad<br/>Nova Lite"]
  end
  n_conv --> n_rep
  n_rep --> n_gpt
  n_rep --> n_nova
  n_rep --> n_son
  n_gpt --> n_juez
  n_nova --> n_juez
  n_son --> n_f1
  n_juez --> n_f1
  n_f1 --> n_ok
```

- **Conversaciones reales** (700 al azar): Tomadas al azar y siempre las mismas, para poder repetir la prueba.
- **Una copia del producto** (Mismo código, mismos prompts): Antes de comparar modelos, revisamos que la copia calificara como el original.
- **El actual** (GPT-4o mini): Es la referencia: contra él se miden costo, velocidad y calidad.
- **Los candidatos** (Nova Micro · Lite · Pro): Los tres tamaños, para saber qué compra cada centavo de más.
- **El techo de calidad** (Claude Sonnet): Para saber cuánta calidad se deja de comprar con uno más barato.
- **Etiquetas a ciegas** (Sin saber qué modelo): Otra IA marcó la respuesta correcta sin saber quién había contestado. Es un límite de la prueba, y así se dijo.
- **Aciertos y fallas, por separado** (F1 por clase): Un solo promedio escondía que el modelo barato detectaba menos errores.
- **Costo, velocidad y calidad** (Nova Lite): 54 % más barato a precio de lista y casi el doble de rápido, pero detecta menos errores. Recomendamos probarlo en paralelo antes de cambiar.

**Por qué así.** Primero 40 conversaciones para los cinco modelos y luego 700 para los finalistas: solo se gasta donde hay duda.

</details>

### Pronósticos para el mercado eléctrico

*Para ver venir un riesgo financiero · Bravos Energía*

**El reto.** En el mercado eléctrico de México, cada empresa debe mantener un indicador de seguridad financiera dentro de su límite. Si se pasa, tiene que actuar rápido.

**Qué hice**

- Construí pronósticos de series de tiempo con regresores, que además usan datos externos que ayudan a explicar el resultado.
- Construí modelos estadísticos y econométricos para participantes del mercado.
- Automaticé tareas del sistema de información del mercado.
- Cuidé las bases de datos SQL que alimentan a los modelos.

**Qué se decidió y por qué**

- **No solo el pasado**: Precios y contratos explican buena parte del movimiento, así que los modelos también los miran.
- **Varios futuros en lugar de un número**: Lo que importa es el riesgo de pasar el límite.

**El resultado.** Los pronósticos avisaban a tiempo del riesgo financiero.

Hecho con: Python · SQL · Time Series Forecasting · Econometrics

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Lo que ya se sabe"]
    direction TB
    n_mk["El mercado<br/>Precios y asignaciones"]
    n_cl["Cada empresa<br/>Contratos y estados de cuenta"]
  end
  subgraph z1["Base"]
    direction TB
    n_sql["Todo en un lugar<br/>SQL Server"]
  end
  subgraph z2["Modelos"]
    direction TB
    n_ts["El pasado y sus causas<br/>Python + R"]
    n_esc["Varios futuros<br/>Escenarios"]
  end
  subgraph z3["Aviso"]
    direction TB
    n_al["Un aviso con tiempo para actuar"]
  end
  n_mk --> n_sql
  n_cl --> n_sql
  n_sql --> n_ts
  n_ts --> n_esc
  n_esc --> n_al
```

- **El mercado** (Precios y asignaciones): Los publica cada día el sistema de información del mercado.
- **Cada empresa** (Contratos y estados de cuenta): Lo que ya se debe no se pronostica: se sabe.
- **Todo en un lugar** (SQL Server): Con su historia, que es de lo que aprende un pronóstico.
- **El pasado y sus causas** (Python + R): Series de tiempo que también miran precios y contratos, no solo su propia historia.
- **Varios futuros** (Escenarios): Lo que importa no es un número exacto sino el riesgo de pasar el límite.
- **Un aviso con tiempo para actuar**: La empresa se entera antes de acercarse a su límite de obligaciones financieras.

**Por qué así.** Termina en un aviso y no en una gráfica, porque el fin era que alguien actuara a tiempo.

</details>

### Modelos de riesgo de crédito para energía solar

*Cuatro preguntas, cuatro modelos y una persona que aprueba · 2025 – 2026*

**El reto.** Había un prototipo, pero volver a entrenarlo era una tarea de notebooks y scripts que solo podía hacer un experto.

**Qué hice**

- Lideré la primera fase y en la segunda llevé el plan y el trato con el cliente. La construyó el equipo.
- Separamos el problema en cuatro preguntas: preaprobar, aprobar, probabilidad de no pagar y monto.
- Entrenamos los cuatro al mismo tiempo, en lugar de uno tras otro.
- Hicimos obligatorio que una persona revise y apruebe antes de publicar un modelo.

**20 min** para entrenar, en lugar de 60 · **4** modelos a la vez

**Qué se decidió y por qué**

- **Cuatro modelos y no uno**: Cada pregunta del negocio tiene su propia respuesta.
- **Subir un archivo es el botón**: El equipo no tiene que aprender una consola de machine learning.
- **Una persona aprueba**: Un proceso que termina bien puede dar un modelo malo.

**Qué salió mal y cómo se resolvió**

- **El modelo aprobaba de más**: Había aprendido casi solo de casos buenos. Agregamos unas 280 solicitudes rechazadas y se volvió a entrenar.
- **El entrenamiento fallaba a los 7 minutos**: Se acababa el tiempo instalando librerías. Se usó una imagen que ya las trae.
- **El archivo llegaba y no pasaba nada**: Al almacén le faltaba permiso para avisarle a la función.

**El resultado.** Entrenar pasó de unos 60 a 20 minutos, y los cuatro modelos quedaron instalados. La empresa los puede volver a entrenar con solo subir un archivo.

**Lo que aprendí.** El problema más serio no fue el algoritmo: fueron los datos que faltaban.

Hecho con: Amazon SageMaker · AutoGluon · AWS Lambda · Amazon S3

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Un archivo"]
    direction TB
    n_xls["El equipo sube un Excel<br/>Amazon S3"]
    n_lam["Arranca solo<br/>AWS Lambda"]
  end
  subgraph z1["Limpieza"]
    direction TB
    n_pre["Prepara los datos<br/>SageMaker Processing"]
  end
  subgraph z2["Cuatro preguntas a la vez"]
    direction TB
    n_m1["¿Se preaprueba?<br/>AutoGluon"]
    n_m2["¿Se aprueba?<br/>AutoGluon"]
    n_m3["¿Va a pagar?<br/>AutoGluon"]
    n_m4["¿Cuánto?<br/>AutoGluon"]
  end
  subgraph z3["Una persona decide"]
    direction TB
    n_reg["Revisa y aprueba<br/>Model Registry"]
  end
  subgraph z4["Servicio"]
    direction TB
    n_ep["La app pregunta<br/>Endpoint"]
  end
  n_xls --> n_lam
  n_lam --> n_pre
  n_pre --> n_m1
  n_pre --> n_m2
  n_pre --> n_m3
  n_pre --> n_m4
  n_m1 --> n_reg
  n_m2 --> n_reg
  n_m3 --> n_reg
  n_m4 --> n_reg
  n_reg --> n_ep
```

- **El equipo sube un Excel** (Amazon S3): No tienen que tocar la consola de machine learning.
- **Arranca solo** (AWS Lambda): La llegada del archivo lanza todo.
- **Prepara los datos** (SageMaker Processing): Los cuatro modelos aprenden de los mismos datos limpios.
- **¿Se preaprueba?** (AutoGluon): Un primer filtro con pocos datos.
- **¿Se aprueba?** (AutoGluon): Con la solicitud completa.
- **¿Va a pagar?** (AutoGluon): La probabilidad de incumplimiento.
- **¿Cuánto?** (AutoGluon): El monto que se podría prestar.
- **Revisa y aprueba** (Model Registry): Ningún modelo se publica solo. No aprobarlo es también la forma de regresar.
- **La app pregunta** (Endpoint): Contesta cada solicitud con la versión aprobada.

**Por qué así.** En crédito, un modelo no debe aprobarse solo. Y entrenar los cuatro a la vez lo bajó de unos 60 a 20 minutos.

</details>

### Transcripción de audio en GPU

*Dos audios a la vez, en la misma tarjeta · 2025*

**El reto.** Querían ir más rápido sin comprar más máquinas y sin quedarse sin memoria.

**Qué hice**

- Lideré el proyecto.
- Medimos cada etapa: transcribir, alinear palabras y separar quién habla.
- Bajamos cuánto toma a la vez cada copia del modelo, para que cupieran dos.
- Pusimos el límite en dos: con tres se acababa la memoria.

**−34%** de tiempo, con 50 audios

**Qué se decidió y por qué**

- **Dos copias y no tres**: Con tres se acababa la memoria.
- **Para crecer, más máquinas**: Y no más copias en la misma.
- **Los audios largos, solos**: La memoria que usan depende de su duración.

**Qué salió mal y cómo se resolvió**

- **El problema no era el cálculo**: Al medir cada etapa se vio que buena parte del tiempo se iba en leer y cargar, con la tarjeta esperando. Con dos copias del modelo, esa espera se aprovecha.

**El resultado.** Con 10 audios tardó 21 % menos y con 50, 34 % menos, sin fallas de memoria. También comparamos el costo, para que la empresa decidiera con los dos datos: ese servicio no salía más barato que el servidor que ya tenía.

**Lo que aprendí.** Cada audio tardó más, y aun así el lote terminó antes. Hay que medir lo que le importa al negocio.

Hecho con: Amazon SageMaker · Docker · TorchServe · Amazon S3 · Amazon CloudWatch

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Las llamadas"]
    direction TB
    n_s3["Los audios del día<br/>Amazon S3"]
  end
  subgraph z1["El reparto"]
    direction TB
    n_bt["Los reparte uno por uno<br/>SageMaker Batch"]
  end
  subgraph z2["Una sola tarjeta gráfica"]
    direction TB
    n_w1["Primera copia<br/>TorchServe"]
    n_w2["Segunda copia<br/>TorchServe"]
    n_gpu["Comparten la GPU<br/>NVIDIA T4"]
  end
  subgraph z3["Lo que sale"]
    direction TB
    n_txt["El texto, y quién lo dijo<br/>Transcripción y hablantes"]
    n_cw["Tiempo y memoria, medidos<br/>CloudWatch"]
  end
  n_s3 --> n_bt
  n_bt --> n_w1
  n_bt --> n_w2
  n_w1 --> n_gpu
  n_w2 --> n_gpu
  n_gpu --> n_txt
  n_txt --> n_cw
```

- **Los audios del día** (Amazon S3): Con una lista que dice cuáles procesar.
- **Los reparte uno por uno** (SageMaker Batch): Se prende para el lote y se apaga al terminar.
- **Primera copia** (TorchServe): Tiene su propia copia de los modelos.
- **Segunda copia** (TorchServe): Cabe porque se bajó el tamaño del lote. Con una tercera, se acababa la memoria.
- **Comparten la GPU** (NVIDIA T4): Antes sobraba la mitad de la memoria.
- **El texto, y quién lo dijo** (Transcripción y hablantes): Tres pasos: escribir, ubicar cada palabra en el tiempo y separar las voces.
- **Tiempo y memoria, medidos** (CloudWatch): Lote por lote, antes y después.

**Por qué así.** Cada audio tarda más, pero van dos a la vez y el lote termina antes. Por eso se mide el lote, no cada audio.

</details>

### Score de cobranza

*A quién llamar primero · DataKnow*

**El reto.** Quien debe pocos días no se comporta como quien debe meses. Y el resultado depende de qué entidad pregunta.

**Qué hice**

- Integré el score al mismo orquestador que usaban los otros modelos.
- Construí el proceso por archivos: recibe, cruza los datos, califica y entrega.
- El equipo de ciencia de datos entrenó los cuatro modelos, uno para cada etapa del atraso.
- Reescribimos un modelo para que corriera en la plataforma, y lo comparamos con el original.

**Qué se decidió y por qué**

- **Cuatro modelos y no uno**: Uno para cada etapa del atraso.
- **Por archivos, no calculado por adelantado**: El resultado depende de qué entidad pregunta.
- **Regresar las columnas del cliente**: Así no tiene que unir dos archivos.

**Qué salió mal y cómo se resolvió**

- **El modelo no hablaba el idioma de la plataforma**: Hubo que reescribirlo. Comparamos las dos versiones antes de cambiar.

**El resultado.** Se probó en producción en 2023. En una muestra de 50 casos, la versión nueva coincidió con la original en todos.

Hecho con: Databricks · LightGBM · MLflow · Delta Lake · AWS Lambda · Amazon S3

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["El archivo"]
    direction TB
    n_csv["La lista de cuentas<br/>Buzón seguro"]
    n_s3["Una carpeta para cada una<br/>S3 + Lambda"]
  end
  subgraph z1["Contexto"]
    direction TB
    n_sil["Cruza sus cuentas<br/>Delta Lake"]
    n_fs["Agrega las variables<br/>Feature Store"]
  end
  subgraph z2["Cuatro modelos"]
    direction TB
    n_reg["¿A quién se califica?<br/>Reglas"]
    n_mod["Uno para cada etapa<br/>LightGBM"]
  end
  subgraph z3["Entrega"]
    direction TB
    n_out["A quién llamar primero"]
  end
  n_csv --> n_s3
  n_s3 --> n_sil
  n_sil --> n_fs
  n_fs --> n_reg
  n_reg --> n_mod
  n_mod --> n_out
```

- **La lista de cuentas** (Buzón seguro): La entidad financiera deja su archivo, y eso arranca el proceso.
- **Una carpeta para cada una** (S3 + Lambda): La carpeta dice de quién es el archivo.
- **Cruza sus cuentas** (Delta Lake): Cuánto de la deuda es con esa entidad y cuánto con otras.
- **Agrega las variables** (Feature Store): Con solo el documento de la persona.
- **¿A quién se califica?** (Reglas): Primero separa a quienes no debe calificar, y dice por qué.
- **Uno para cada etapa** (LightGBM): Quien debe pocos días se comporta distinto de quien debe meses.
- **A quién llamar primero**: Calificación y grupo, con las mismas columnas que mandó el cliente.

**Por qué así.** No se calculó por adelantado porque el resultado depende de quién pregunta. Por eso trabaja por archivos.

</details>

### Sensor de actividad para diabetes

*Un prototipo, del circuito al código · Ibero*

**El reto.** Para estudiar a personas con diabetes, los investigadores necesitaban medir su actividad y algunas señales del cuerpo.

**Qué hice**

- Diseñé el circuito y el prototipo físico.
- Programé el microcontrolador que lee los sensores.
- Escribí los algoritmos: pasos, ritmo cardiaco, temperatura y calidad del sueño.

**El resultado.** Un prototipo de investigación que funciona y mide pasos, ritmo cardiaco, temperatura y sueño en un solo aparato.

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["En el cuerpo"]
    direction TB
    n_imu["Movimiento<br/>IMU"]
    n_fc["Latido<br/>Frecuencia cardiaca"]
    n_tmp["Temperatura"]
  end
  subgraph z1["El circuito"]
    direction TB
    n_mc["Lee las tres señales<br/>Microcontrolador"]
  end
  subgraph z2["Los algoritmos"]
    direction TB
    n_pas["Cuenta pasos"]
    n_sue["Calidad del sueño"]
  end
  subgraph z3["Uso"]
    direction TB
    n_inv["Un estudio sobre diabetes"]
  end
  n_imu --> n_mc
  n_fc --> n_mc
  n_tmp --> n_mc
  n_mc --> n_pas
  n_mc --> n_sue
  n_pas --> n_inv
  n_sue --> n_inv
```

- **Movimiento** (IMU): Siente la aceleración y el giro.
- **Latido** (Frecuencia cardiaca): Latidos por minuto.
- **Temperatura**: De la piel, a lo largo del día.
- **Lee las tres señales** (Microcontrolador): Decide cuándo leer cada sensor. Tomás diseñó el circuito y su forma física.
- **Cuenta pasos**: Busca el patrón de un paso dentro del movimiento.
- **Calidad del sueño**: Junta quietud, latido y temperatura.
- **Un estudio sobre diabetes**: Para saber qué tan activas son las personas del estudio.

**Por qué así.** Un solo aparato junta varias mediciones, así las señales son del mismo momento y se pueden comparar.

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

**Qué se decidió y por qué**

- **Reescribir y no solo mover**: El mismo código en la nube seguiría usando una sola máquina.
- **Migrar por etapas**: En el orden del análisis: carga, una variable a la vez, todas juntas y grupos.

**El resultado.** De cuatro semanas a un día.

Hecho con: Databricks · PySpark

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Antes"]
    direction TB
    n_win["Una tarea tras otra<br/>Servidores propios"]
  end
  subgraph z1["Carga"]
    direction TB
    n_s3["Los archivos, en la nube<br/>Amazon S3"]
  end
  subgraph z2["En paralelo"]
    direction TB
    n_etl["Muchas máquinas a la vez<br/>Databricks + PySpark"]
  end
  subgraph z3["El análisis"]
    direction TB
    n_bi["Una variable a la vez<br/>Bivariado"]
    n_mu["Todas contra todas<br/>Multivariado"]
    n_re["Grupos útiles<br/>Recategorización"]
  end
  subgraph z4["Resultado"]
    direction TB
    n_mod["Listas para los modelos<br/>Clasificación"]
  end
  n_win --> n_s3
  n_s3 --> n_etl
  n_etl --> n_bi
  n_bi --> n_mu
  n_mu --> n_re
  n_re --> n_mod
```

- **Una tarea tras otra** (Servidores propios): Cada ciclo tardaba unas cuatro semanas. Si algo fallaba, había que volver a empezar.
- **Los archivos, en la nube** (Amazon S3): Primero se eligió qué historia hacía falta, para no mover todo.
- **Muchas máquinas a la vez** (Databricks + PySpark): Tomás reescribió el proceso para que el trabajo se reparta entre varias máquinas. Esto fue lo que lo hizo rápido.
- **Una variable a la vez** (Bivariado): ¿Cuánto ayuda cada dato a predecir? Fue la etapa más larga.
- **Todas contra todas** (Multivariado): Quita las que repiten información.
- **Grupos útiles** (Recategorización): Junta los valores que se comportan igual.
- **Listas para los modelos** (Clasificación): Con las variables elegidas. El ciclo completo tarda un día.

**Por qué así.** Subir a la nube no acelera nada por sí solo. Lo que aceleró fue reescribir el proceso para que trabaje en paralelo.

</details>

### Orquestador de MLOps en Databricks

*Meta: 2 meses en lugar de 6 a 9 · DataKnow*

**El reto.** Poner a trabajar un modelo de crédito nuevo tomaba de 6 a 9 meses, porque cada uno se construía y se certificaba desde cero.

**Qué hice**

- Participé en el diseño y el desarrollo del orquestador, una app dentro de Databricks que coordina todos los pasos.
- Hicimos que exporte los modelos de un ambiente a otro, siempre por el mismo camino.
- Hicimos que las predicciones corran solas cuando se actualizan las capas del lakehouse.
- La idea: certificar la app una vez y reutilizarla con cada modelo nuevo.

**Qué se decidió y por qué**

- **Mover el modelo, no volver a entrenarlo**: Lo que se probó es lo que se usa.
- **Ajustes en lugar de código**: Agregar un modelo es declarar sus tablas y sus variables.
- **Procesar solo lo que cambió**: Son decenas de millones de personas: no tiene sentido recalcular a todas cada vez.

**Qué salió mal y cómo se resolvió**

- **Los valores vacíos escondían cambios**: La comparación no trataba dos vacíos como iguales. Se cambió la forma de comparar.
- **Librerías que no coincidían**: Entre el entrenamiento y el uso. El registro de modelos lo avisó.

**El resultado.** La meta: un modelo nuevo trabajando en 2 meses, en lugar de 6 a 9.

Hecho con: Databricks · MLOps · MLflow · Delta Lake

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Algo cambia"]
    direction TB
    n_s3["Llegan datos nuevos<br/>S3 + Lambda"]
  end
  subgraph z1["Orquestador"]
    direction TB
    n_orq["Una app para todos los modelos<br/>Databricks"]
    n_cfg["Los ajustes de cada modelo<br/>Configuración"]
  end
  subgraph z2["Solo lo que cambió"]
    direction TB
    n_fs["Variables listas para usar<br/>Feature Store"]
    n_inf["Califica<br/>MLflow + PySpark"]
  end
  subgraph z3["Entrega"]
    direction TB
    n_del["La última calificación<br/>Delta Lake"]
    n_api["En línea o en archivo<br/>API Gateway + DynamoDB"]
  end
  n_s3 --> n_orq
  n_cfg --> n_orq
  n_orq --> n_fs
  n_fs --> n_inf
  n_inf --> n_del
  n_del --> n_api
```

- **Llegan datos nuevos** (S3 + Lambda): La llegada del archivo arranca todo.
- **Una app para todos los modelos** (Databricks): Se certifica una sola vez. Un modelo nuevo es una configuración nueva.
- **Los ajustes de cada modelo** (Configuración): Qué tablas, qué llaves, qué variables y qué correr.
- **Variables listas para usar** (Feature Store): Compara y actualiza solo a las personas cuyos datos cambiaron.
- **Califica** (MLflow + PySpark): El modelo viaja con su receta: para calificar basta la lista de personas.
- **La última calificación** (Delta Lake): Una tabla con la última de cada persona.
- **En línea o en archivo** (API Gateway + DynamoDB): El mismo resultado alimenta las dos.

**Por qué así.** Lo que tardaba meses no era el modelo sino certificar cada aplicación. Con una sola app, se certifica una vez.

</details>

### CI/CD para Databricks

*Los mismos pasos cada vez · DataKnow*

**El reto.** Cuando la infraestructura de una plataforma de datos se instala a mano, un paso olvidado la puede romper.

**Qué hice**

- Diseñé los pipelines junto con el equipo de DevSecOps, que cuida desarrollo, seguridad y operación.
- Pusimos la configuración de la plataforma en código.
- Usamos Jenkins y la línea de comandos de Databricks, así cada cambio se instala solo y con los mismos pasos.

**Qué se decidió y por qué**

- **Una rama por ambiente**: El historial dice qué hay en cada lugar.
- **La herramienta que ya estaba aprobada**: Jenkins ya estaba auditado. Una más nueva habría tenido que empezar de cero.
- **Revisión de otra persona**: Antes de pruebas y antes de producción.

**Qué salió mal y cómo se resolvió**

- **Databricks no estaba conectado al repositorio**: El primer paso se hacía a mano, siempre igual. De ahí en adelante, todo quedó automático.
- **No veía los modelos**: Al usuario de despliegue le faltaba permiso de lectura. Ahora se le da al registrar un modelo.

**El resultado.** Cada cambio sigue el mismo camino, sin pasos a mano.

Hecho con: CI/CD · Jenkins · Databricks

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Desarrollo"]
    direction TB
    n_dev["Se escribe un cambio<br/>Databricks"]
    n_git["Se guarda en su rama<br/>Bitbucket"]
  end
  subgraph z1["Revisión"]
    direction TB
    n_pr["Otra persona aprueba<br/>Pull request"]
  end
  subgraph z2["Instalación"]
    direction TB
    n_jen["Siempre los mismos pasos<br/>Jenkins"]
    n_mlf["Trae el modelo probado<br/>MLflow"]
  end
  subgraph z3["Ambientes"]
    direction TB
    n_uat["Pruebas<br/>UAT"]
    n_prod["Producción<br/>PROD"]
  end
  n_dev --> n_git
  n_git --> n_pr
  n_pr --> n_jen
  n_jen --> n_mlf
  n_jen --> n_uat
  n_mlf --> n_uat
  n_uat --> n_prod
```

- **Se escribe un cambio** (Databricks): Cada ambiente vive en su propia cuenta de AWS.
- **Se guarda en su rama** (Bitbucket): Cada rama es un ambiente: el historial dice qué hay en cada lugar.
- **Otra persona aprueba** (Pull request): Nadie instala nada a mano en pruebas ni en producción.
- **Siempre los mismos pasos** (Jenkins): Era la herramienta oficial y ya auditada. Copia el código.
- **Trae el modelo probado** (MLflow): No se vuelve a entrenar: lo que se probó es lo que se usa.
- **Pruebas** (UAT): Aquí se compara con un ejemplo guardado.
- **Producción** (PROD): Aquí solo se llega con una segunda aprobación.

**Por qué así.** Jenkins mueve el código y MLflow mueve el modelo. Con los mismos pasos cada vez, instalar deja de depender de la memoria de alguien.

</details>

### Base de nube de bajo costo para una tienda

*Un solo servidor que se vuelve a armar solo · 2026*

**El reto.** La primera versión usaba Kubernetes administrado. Para un solo servidor, administrarlo costaba más que el servidor.

**Qué hice**

- Preparé la cuenta y la red de producción, y la base de datos compartida.
- Puse el acceso a la base sin abrirla a internet.
- Hice que los cambios se instalen sin llaves guardadas y se detengan si van a borrar algo delicado.
- El equipo pasó el sitio a un Kubernetes más ligero, en un solo servidor.

**4 min** para volver solo

**Qué se decidió y por qué**

- **Un Kubernetes ligero en un solo servidor**: A cambio, hay unos minutos de caída si falla. Para un sitio nuevo, se aceptó.
- **Un servidor desechable**: Todo lo importante vive afuera. Si se descompone, no se repara: se crea otro.

**Qué salió mal y cómo se resolvió**

- **El inicio de sesión no servía sin HTTPS**: La sesión solo viaja cifrada. Tuvo que esperar al dominio con su certificado.
- **Fotos muy pesadas**: El equipo les cambió el formato y pasaron de unos 156 a 14 MB en total.

**El resultado.** El sitio se publicó con su catálogo y su contenido. Quitamos el servidor a propósito y volvió solo en unos 4 minutos.

**Lo que aprendí.** La cuenta de costos se hace antes del primer despliegue, no después de la primera factura.

Hecho con: k3s · Amazon EC2 · Amazon RDS · Terraform · GitHub Actions · AWS Secrets Manager

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Lo que entra"]
    direction TB
    n_web["Las visitas<br/>HTTPS"]
    n_gh["Cada cambio<br/>GitHub Actions"]
  end
  subgraph z1["Un servidor pequeño"]
    direction TB
    n_k3s["Kubernetes ligero<br/>k3s + EC2"]
    n_app["La aplicación<br/>Next.js + FastAPI"]
  end
  subgraph z2["Datos"]
    direction TB
    n_pg["Base compartida<br/>Amazon RDS"]
    n_s3["Imágenes<br/>Amazon S3"]
  end
  n_web --> n_k3s
  n_gh --> n_k3s
  n_k3s --> n_app
  n_app --> n_pg
  n_app --> n_s3
```

- **Las visitas** (HTTPS): Catálogo, contenido y formulario de registro.
- **Cada cambio** (GitHub Actions): Sin llaves guardadas. Si el plan borra algo delicado, se detiene y lo revisa una persona.
- **Kubernetes ligero** (k3s + EC2): La versión administrada costaba unos 73 dólares al mes antes de correr algo. Para un solo servidor, no tenía sentido.
- **La aplicación** (Next.js + FastAPI): El navegador solo habla con el sitio. La API no se expone.
- **Base compartida** (Amazon RDS): Una sola base y un espacio aparte para cada aplicación, en red privada.
- **Imágenes** (Amazon S3): Privadas: las entrega la aplicación.

**Por qué así.** Con un solo servidor, lo caro era administrarlo. Hacer la cuenta antes cambió el diseño.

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
- Ese lugar se planeó como una cuenta del propio cliente, así la solución es suya aunque cambie de proveedor.
- Lo ensayamos primero en un ambiente propio, con todo y permisos y costos.

**Qué se decidió y por qué**

- **Los tableros oficiales de AWS**: Los mantiene AWS. El esfuerzo se va en entender el gasto, no en dibujar gráficas.
- **Ensayar en una cuenta propia**: Los errores de permisos salieron en casa y no en la cuenta del cliente.
- **No prometer tiempo real**: AWS tarda cerca de un día en asentar el gasto. Prometer más habría sido falso.

**Qué salió mal y cómo se resolvió**

- **No había historia**: El detalle empieza el día en que se activa. Para lo anterior hay otra fuente, con menos detalle.
- **El tablero costaba más que lo que vigilaba**: En la cuenta de pruebas, al acabar el periodo gratis. Se apagó, y de ahí salió el correo diario.
- **El despliegue se atoraba**: Faltaba un permiso para una ruta. Se agregó, sin dar acceso de administrador.

**El resultado.** La solución se probó de principio a fin, con los tres tableros oficiales de AWS funcionando. La meta: ver el gasto en menos de 24 horas.

**Lo que aprendí.** Hay que ensayar en casa antes de pedirle accesos al cliente.

Hecho con: FinOps · AWS Glue · Amazon Athena · Amazon QuickSight

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Las cuentas"]
    direction TB
    n_cta["Varias cuentas de AWS"]
  end
  subgraph z1["El detalle"]
    direction TB
    n_cur["Cada cargo, cada día<br/>AWS Data Exports"]
    n_s3["En un solo lugar<br/>Amazon S3"]
  end
  subgraph z2["Orden"]
    direction TB
    n_glue["Reconoce las tablas<br/>AWS Glue"]
    n_ath["Las preguntas, en SQL<br/>Amazon Athena"]
  end
  subgraph z3["Para decidir"]
    direction TB
    n_cudos["El equipo técnico<br/>QuickSight"]
    n_dir["La dirección<br/>Cinco preguntas"]
  end
  n_cta --> n_cur
  n_cur --> n_s3
  n_s3 --> n_glue
  n_glue --> n_ath
  n_ath --> n_cudos
  n_ath --> n_dir
```

- **Varias cuentas de AWS**: Cada una gasta por su lado y nadie ve el total hasta fin de mes.
- **Cada cargo, cada día** (AWS Data Exports): El detalle oficial de la factura: qué recurso, cuánto y con qué descuento.
- **En un solo lugar** (Amazon S3): Solo el servicio de exportación y esas cuentas pueden escribir ahí.
- **Reconoce las tablas** (AWS Glue): Una vez al día reconoce lo nuevo.
- **Las preguntas, en SQL** (Amazon Athena): Vistas del marco oficial de AWS, en lugar de inventarlas.
- **El equipo técnico** (QuickSight): Qué recurso subió y por qué.
- **La dirección** (Cinco preguntas): Gasto del mes, ahorro, antes y después de impuestos, uso real y servicios principales.

**Por qué así.** Primero ensayamos en una cuenta propia. Ahí salieron los errores de permisos, y no en la del cliente.

</details>

### Data lake de e-commerce

*De reportes a mano a una sola verdad · 2025 – 2026*

**El reto.** Una empresa de e-commerce B2B tenía sus datos en tres sistemas. Los reportes se armaban a mano y cada uno contaba algo distinto.

**Qué hice**

- Lideré el proyecto.
- Conectamos la app, su base de datos y el CRM, el sistema donde se atiende a los clientes.
- Ordenamos los datos en tres capas: crudos, limpios y listos para analizar.
- Conservamos los tableros que el equipo ya usaba.

**Qué se decidió y por qué**

- **Una herramienta por fuente**: Una función pequeña para la app, una copia de cambios para la base y un conector para el CRM.
- **Pagar por consulta**: No hay un clúster que mantener prendido.
- **Separar a quien crea de quien instala**: Los permisos altos se usan una sola vez. Después, cada cambio entra con permisos acotados.

**Qué salió mal y cómo se resolvió**

- **Columnas con nombres en clave**: Y cambiaban. Se hizo una utilidad que lee la estructura y les regresa su nombre legible.
- **Fallaba aun con los permisos correctos**: Faltaba el permiso en la segunda capa, la de los datos. No basta con tener uno.
- **Horarios corridos**: Por la zona horaria del programador. Ahora está escrita.

**El resultado.** Una sola versión de la verdad, que se carga sola.

Hecho con: Amazon S3 · AWS Glue · Athena · Metabase

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Tres sistemas"]
    direction TB
    n_app["La app de ventas<br/>App sin código"]
    n_db["Su base de datos<br/>MySQL"]
    n_crm["Atención a clientes<br/>CRM"]
  end
  subgraph z1["Cada uno a su manera"]
    direction TB
    n_lam["Pide página por página<br/>AWS Lambda"]
    n_dms["Copia lo que cambió<br/>AWS DMS"]
    n_flow["Conector listo<br/>Amazon AppFlow"]
  end
  subgraph z2["Limpiar y unir"]
    direction TB
    n_bro["Tal como llegó<br/>Amazon S3"]
    n_sil["Sin duplicados<br/>AWS Glue + Iceberg"]
  end
  subgraph z3["Una sola verdad"]
    direction TB
    n_gol["Un modelo de ventas<br/>Iceberg"]
  end
  subgraph z4["Uso"]
    direction TB
    n_ath["Consultas<br/>Amazon Athena"]
    n_meta["Los tableros que ya conocían<br/>Metabase"]
  end
  n_app --> n_lam
  n_db --> n_dms
  n_crm --> n_flow
  n_lam --> n_bro
  n_dms --> n_bro
  n_flow --> n_bro
  n_bro --> n_sil
  n_sil --> n_gol
  n_gol --> n_ath
  n_ath --> n_meta
```

- **La app de ventas** (App sin código): Sus columnas traían nombres en clave que cambiaban. Un diccionario los regresa a nombres legibles.
- **Su base de datos** (MySQL): Donde viven pedidos y productos.
- **Atención a clientes** (CRM): Contactos, empresas y negocios.
- **Pide página por página** (AWS Lambda): Dos veces al día. Controla cuántas peticiones van a la vez, reintenta y avisa por correo.
- **Copia lo que cambió** (AWS DMS): Primero todo, y después solo los cambios.
- **Conector listo** (Amazon AppFlow): Una vez al día, lo que cambió en las últimas 24 horas.
- **Tal como llegó** (Amazon S3): Se guarda el original, para poder procesarlo de nuevo.
- **Sin duplicados** (AWS Glue + Iceberg): Iceberg permite actualizar una fila y agregar columnas sin empezar de cero.
- **Un modelo de ventas** (Iceberg): Las tres fuentes cuentan lo mismo.
- **Consultas** (Amazon Athena): Se paga por consulta. No hay servidor que cuidar.
- **Los tableros que ya conocían** (Metabase): El equipo no tuvo que aprender otra herramienta.

**Por qué así.** Una herramienta por fuente en lugar de una para todo: cada sistema entrega sus datos de forma distinta.

</details>

### Plataforma de datos para farmacias

*El catálogo que consulta un agente de IA · 2026*

**El reto.** Los productos eran etiquetas cortas, como las de un ticket. No decían claro la sustancia, la marca ni si piden receta, y un agente de IA no puede adivinar eso.

**Qué hice**

- Guardo cada archivo original sin tocarlo, con un registro de dónde salió.
- Construí tres capas con dbt: crudo, limpio y listo para usar. Cada fila dice de qué archivo y de qué corrida viene.
- Crucé los productos con el registro sanitario oficial para saber la sustancia, la marca y si piden receta. Si los registros empatan, dice que con receta.
- Escribí una prueba que falla si entre el archivo original y la primera capa falta una sola fila.
- Publico el catálogo por versiones: el agente solo pasa a uno nuevo cuando está completo.
- Sumé el directorio de sucursales, con la ubicación de cada una en el mapa.

**21,000+** productos listos para consultar · **~15,000** registros sanitarios oficiales cruzados

**Qué se decidió y por qué**

- **Exportar un respaldo en lugar de conectarse**: No se abrió red ni se usó contraseña. Y deja una copia.
- **Pagar por consulta, no por un clúster**: Estimamos los datos de los próximos años y eran medianos: no justificaban algo siempre prendido.
- **Solo el catálogo al inicio**: Ventas, clientes y recetas traen obligaciones legales. Lo que nadie necesita todavía no se copia.

**Qué salió mal y cómo se resolvió**

- **La exportación fallaba y todo parecía bien**: Se agregó una comprobación: si no termina completa, el despliegue falla.
- **El registro se contradecía**: Una misma sustancia salía con receta y sin receta. Gana la mayoría y, si hay empate, se pide receta.
- **La misma marca, escrita de varias formas**: Se usa la forma más registrada.

**El resultado.** Quedaron más de 21,000 productos listos para consultar, y son el catálogo del agente de WhatsApp.

Hecho con: Amazon S3 · AWS Glue · Amazon Athena · dbt · Apache Iceberg · Terraform

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Fuentes"]
    direction TB
    n_erp["Copia del sistema de operación<br/>RDS Snapshot Export"]
    n_reg["Registro sanitario oficial<br/>Archivo público"]
    n_suc["Sucursales<br/>Amazon Location"]
  end
  subgraph z1["Tal como llegó"]
    direction TB
    n_land["Cada lote, sin tocar<br/>Amazon S3"]
  end
  subgraph z2["Limpieza"]
    direction TB
    n_bro["Bronze: con su historia<br/>Iceberg + Athena"]
    n_sil["Silver: producto limpio<br/>dbt"]
  end
  subgraph z3["Entrega"]
    direction TB
    n_gol["Gold: solo lo que se sirve<br/>Iceberg"]
    n_pub["Publica sin sustos<br/>Python"]
  end
  subgraph z4["Uso"]
    direction TB
    n_ag["El agente de IA<br/>WhatsApp"]
    n_ana["Los analistas<br/>Amazon Athena"]
  end
  n_erp --> n_land
  n_reg --> n_land
  n_suc --> n_land
  n_land --> n_bro
  n_bro --> n_sil
  n_sil --> n_gol
  n_gol --> n_pub
  n_pub --> n_ag
  n_gol --> n_ana
```

- **Copia del sistema de operación** (RDS Snapshot Export): Se exporta desde un respaldo: sin tocar la base viva y sin usar su contraseña.
- **Registro sanitario oficial** (Archivo público): Dice qué contiene cada medicina y si pide receta.
- **Sucursales** (Amazon Location): Cada dirección se vuelve coordenadas para encontrar la más cercana.
- **Cada lote, sin tocar** (Amazon S3): Con su origen, fecha y huella. Todo se puede volver a procesar.
- **Bronze: con su historia** (Iceberg + Athena): Todos los lotes, y de dónde salió cada fila.
- **Silver: producto limpio** (dbt): Sustancia, marca y receta. Cuando dos fuentes no coinciden, gana la opción más segura.
- **Gold: solo lo que se sirve** (Iceberg): Productos activos, sin precios ni existencias: lo que no hace falta no viaja.
- **Publica sin sustos** (Python): Sube el lote nuevo y solo al final cambia el puntero. Si algo falla, se queda el anterior.
- **El agente de IA** (WhatsApp): Comprueba la huella y se actualiza solo en menos de una hora.
- **Los analistas** (Amazon Athena): Con un tope de cuánto puede leer cada consulta.

**Por qué así.** Empezamos por el dato que alguien necesitaba ya. El catálogo sirvió desde el primer día, y las respuestas sin respaldo del agente bajaron de cerca de 20 % a 11 %.

</details>

### Data warehouse de ventas

*De Excel a mano a un reporte ya hecho · DataKnow*

**El reto.** Con las reglas en el Excel de cada quien, dos personas podían dar dos números distintos. Y armar cada reporte se llevaba buena parte del día.

**Qué hice**

- Hice el mapeo y la migración de los datos.
- Escribí las reglas en SQL, dentro del almacén.
- Junté cientos de tablas en unas pocas, para agrupar clientes y vendedores.
- Conecté el almacén con Power BI.

**Qué se decidió y por qué**

- **Las reglas, dentro del almacén**: Y no en el reporte. Así, cualquier herramienta ve el mismo número.
- **Revisar antes de cargar**: Un archivo malo no entra.
- **Pocas tablas anchas**: Cientos de tablas son difíciles de usar para quien solo quiere contestar una pregunta.

**El resultado.** Los reportes dejaron de hacerse a mano y todos ven el mismo número.

Hecho con: Amazon Redshift · AWS Step Functions · AWS Lambda · Amazon SQS · Amazon S3 · SQL · Power BI

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Origen"]
    direction TB
    n_crm["Los datos de ventas<br/>Salesforce"]
  end
  subgraph z1["Entrada"]
    direction TB
    n_s3["Llegan los archivos<br/>Amazon S3"]
    n_val["Se revisan antes de cargar<br/>AWS Lambda"]
  end
  subgraph z2["Proceso"]
    direction TB
    n_cola["Esperan su turno<br/>Amazon SQS"]
    n_step["Un paso tras otro<br/>Step Functions"]
  end
  subgraph z3["Almacén"]
    direction TB
    n_rs["Cientos de tablas, en unas pocas<br/>Amazon Redshift"]
  end
  subgraph z4["Uso"]
    direction TB
    n_bi["El reporte ya está hecho<br/>Power BI"]
  end
  n_crm --> n_s3
  n_s3 --> n_val
  n_val --> n_cola
  n_cola --> n_step
  n_step --> n_rs
  n_rs --> n_bi
```

- **Los datos de ventas** (Salesforce): Cada analista bajaba archivos y los transformaba a mano en Excel.
- **Llegan los archivos** (Amazon S3): En un solo lugar y con su historia.
- **Se revisan antes de cargar** (AWS Lambda): Un archivo malo no entra, y avisa.
- **Esperan su turno** (Amazon SQS): La fila guarda qué falta procesar.
- **Un paso tras otro** (Step Functions): Si uno falla, el siguiente no arranca.
- **Cientos de tablas, en unas pocas** (Amazon Redshift): Las reglas viven aquí, en procedimientos almacenados, y no en el Excel de cada quien.
- **El reporte ya está hecho** (Power BI): Recibe los datos ya listos.

**Por qué así.** Con las reglas en un solo lugar, dos personas que preguntan lo mismo reciben el mismo número.

</details>

### Pregúntale a tu tablero

*Cada cliente pregunta con sus palabras y ve solo lo suyo · 2025 – 2026*

**El reto.** Sin esto, cada pregunta nueva terminaba en un tablero nuevo. Y con muchos clientes en la misma aplicación, ninguno debe ver los datos de otro.

**Qué hice**

- Lideré el proyecto.
- Planeamos un diccionario con los nombres, los sinónimos y el contexto del negocio.
- Pusimos la separación entre clientes en los datos, fila por fila.
- Fijamos el orden: primero una aplicación de prueba y después la de la empresa.

**Qué se decidió y por qué**

- **La separación, en los datos**: Cada fila dice de quién es. Así el límite es el mismo para el tablero y para las preguntas.
- **Enseñar el vocabulario antes de preguntar**: La herramienta recibe nombres, sinónimos y contexto, porque los clientes no hablan como una base de datos.
- **Primero en una aplicación de prueba**: Se planeó probarlo ahí antes de llevarlo a la aplicación de la empresa.

**Qué salió mal y cómo se resolvió**

- **No se podía subir un archivo de fuera y preguntar sobre él**: Era un límite de la herramienta. Por eso las preguntas trabajan sobre datos ya preparados, con el vocabulario del negocio.
- **Que un cliente vea datos de otro**: La seguridad por fila fue parte del diseño desde los datos, y no algo agregado en la pantalla.

**El resultado.** El proyecto se cerró de manera formal, con la separación entre clientes puesta en los datos, fila por fila.

**Lo que aprendí.** Para que una herramienta entienda la pregunta, primero hay que enseñarle cómo habla el negocio.

Hecho con: Amazon QuickSight · Amazon Q · AWS IAM

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Los datos"]
    direction TB
    n_dat["Datos ya preparados<br/>QuickSight"]
    n_fil["Cada cliente, sus filas<br/>Seguridad por fila"]
  end
  subgraph z1["El lenguaje"]
    direction TB
    n_voc["Cómo habla el negocio<br/>Amazon Q"]
  end
  subgraph z2["El acceso"]
    direction TB
    n_acc["Abre la vista correcta<br/>AWS IAM + scripts"]
  end
  subgraph z3["La aplicación"]
    direction TB
    n_app["Tablero y preguntas<br/>QuickSight integrado"]
    n_per["El cliente pregunta"]
  end
  n_dat --> n_fil
  n_fil --> n_voc
  n_voc --> n_acc
  n_acc --> n_app
  n_app --> n_per
```

- **Datos ya preparados** (QuickSight): Limpios y ordenados antes de que alguien pregunte.
- **Cada cliente, sus filas** (Seguridad por fila): El límite está en los datos. Vale para el tablero y para las preguntas.
- **Cómo habla el negocio** (Amazon Q): Nombres, sinónimos y contexto, para entender una pregunta escrita por una persona.
- **Abre la vista correcta** (AWS IAM + scripts): Los scripts crean el acceso de cada persona y generan su vista.
- **Tablero y preguntas** (QuickSight integrado): Dentro de la aplicación de la empresa, sin ir a otra herramienta.
- **El cliente pregunta**: Con sus palabras, sin saber cómo se guardan los datos.

**Por qué así.** Si la separación estuviera en la pantalla, una pregunta bien hecha podría rodearla. En los datos, el límite es el mismo se pregunte lo que se pregunte.

</details>

### Copiloto del mostrador

*Un diseño: ayuda a vender y muestra cómo se atiende · 2026 · Diseño de arquitectura*

**El reto.** Vigilar no vende. Y nadie sabía qué pedía el cliente ni si la venta se cerraba.

**Qué hice**

- Diseñé la solución y tomé las decisiones.
- Cambié el enfoque: en lugar de vigilar al cajero, ayudarle.
- Dejé las recomendaciones calculadas desde antes, para que nadie espere en el mostrador.
- Ligué cada atención con su ticket, para saber si hubo venta.

**Qué se decidió y por qué**

- **Un copiloto, y no cámaras**: El cumplimiento sale de los mismos datos que deja el copiloto al ayudar a vender.
- **Recomendaciones preparadas desde antes, y no en vivo**: La meta en el mostrador era contestar en 1 a 2 segundos. Consultar todo el historial en ese momento tarda más.
- **Sin IA instalada en cada tienda**: Se consideró y se descartó. El copiloto trabaja solo con conexión.

**Qué podía fallar y cómo lo resuelve el diseño**

- **Que se caiga internet**: Se apaga el copiloto, pero nunca la venta.
- **Depende de otra pieza**: Necesita un punto de venta propio de la empresa. Por eso el plan lo pone después de esa pieza.

**El resultado.** Un diseño terminado, con un plan de 8 hitos. Solo cuatro piezas son nuevas: lo demás se reutiliza del mismo programa de la empresa.

**Lo que aprendí.** Antes de construir lo que te piden, averigua para qué lo necesitan.

Hecho con: Strands Agents · Amazon Bedrock AgentCore · Amazon API Gateway · DynamoDB · dbt · Amazon Athena · Amazon EventBridge · Amazon Data Firehose · Apache Iceberg · Amazon QuickSight

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["El mostrador"]
    direction TB
    n_caj["Un panel en la caja<br/>Punto de venta"]
    n_api["La entrada<br/>API Gateway"]
  end
  subgraph z1["El copiloto"]
    direction TB
    n_cop["Sugiere qué ofrecer<br/>AgentCore + Strands"]
    n_rec["Sugerencias ya preparadas<br/>DynamoDB + dbt"]
  end
  subgraph z2["El registro"]
    direction TB
    n_eve["Cada atención se anota<br/>EventBridge + Firehose"]
    n_ice["Se cruza con el ticket<br/>Apache Iceberg"]
  end
  subgraph z3["La supervisión"]
    direction TB
    n_tab["Cómo se atiende<br/>QuickSight"]
    n_sup["Alguien actúa"]
  end
  n_caj --> n_api
  n_api --> n_cop
  n_cop --> n_rec
  n_cop --> n_eve
  n_eve --> n_ice
  n_ice --> n_tab
  n_tab --> n_sup
```

- **Un panel en la caja** (Punto de venta): El cajero abre una atención sin cambiar de pantalla.
- **La entrada** (API Gateway): Lleva la consulta al copiloto.
- **Sugiere qué ofrecer** (AgentCore + Strands): Identifica al cliente si dio permiso, revisa existencias y sugiere.
- **Sugerencias ya preparadas** (DynamoDB + dbt): Se calculan desde antes, para que la respuesta sea inmediata.
- **Cada atención se anota** (EventBridge + Firehose): Sin que el cajero llene algo más.
- **Se cruza con el ticket** (Apache Iceberg): El ticket lleva el número de la atención. Así se sabe si hubo venta.
- **Cómo se atiende** (QuickSight): Calificaciones y avisos por sucursal.
- **Alguien actúa**: Ve qué piden los clientes y dónde se pierde una venta.

**Por qué así.** Un sistema que vigila incomoda y no vende. Uno que ayuda se usa, y al usarse deja los datos para supervisar.

</details>

## Seguridad y gobierno

Que cada quien vea solo lo que le toca, y que quede registro.

### API de scoring con datos cifrados

*La calificación está lista antes de que alguien la pida · DataKnow*

**El reto.** Los datos de crédito son delicados: hay que usarlos para calcular una calificación sin dejarlos expuestos.

**Qué hice**

- Ayudé a construir el servicio que entrega las calificaciones, junto con el equipo.
- Calculamos las calificaciones antes, en Databricks, y las dejamos listas para consultar.
- Guardamos los datos cifrados.
- Entregamos cada calificación por una API REST privada, solo para sistemas dentro de la red.

**Qué se decidió y por qué**

- **Calcular antes, no al preguntar**: Los datos base no cambian cada minuto. Así, contestar es solo una lectura rápida.
- **Una API privada**: Solo la usan sistemas dentro de la red.
- **Decir por qué no hay calificación**: Si a alguien no se le puede calificar, la respuesta dice la razón en lugar de regresar vacía.

**Qué salió mal y cómo se resolvió**

- **Llegar a los sistemas de la empresa desde la nube**: Tomó semanas de reglas de red en cada ambiente. Es lo que más se subestima.
- **Cobrar lo que no toca**: Una revisión automática podía generar un cobro. Ahora solo se factura si quien pregunta está dado de alta.

**El resultado.** Cada cliente recibe la calificación de quien consulta, y los datos se guardan cifrados.

Hecho con: AWS KMS · AWS Lambda · Amazon API Gateway · REST APIs

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Antes de que pregunten"]
    direction TB
    n_s3["Llegan datos nuevos<br/>Amazon S3"]
    n_dbx["Calcula la calificación<br/>Databricks"]
  end
  subgraph z1["Listo para consultar"]
    direction TB
    n_glue["Lo ordena por persona<br/>AWS Glue"]
    n_ddb["La encuentra al instante<br/>DynamoDB"]
  end
  subgraph z2["El servicio"]
    direction TB
    n_lam["Busca y contesta<br/>AWS Lambda"]
    n_gw["API privada<br/>API Gateway"]
  end
  subgraph z3["Quién la usa"]
    direction TB
    n_ins["Las instituciones"]
    n_fac["El cobro, aparte<br/>Asíncrono"]
  end
  n_s3 --> n_dbx
  n_dbx --> n_glue
  n_glue --> n_ddb
  n_ddb --> n_lam
  n_lam --> n_gw
  n_gw --> n_ins
  n_lam --> n_fac
```

- **Llegan datos nuevos** (Amazon S3): El propio archivo arranca el proceso.
- **Calcula la calificación** (Databricks): Para todos, por adelantado. Los datos base no cambian cada minuto.
- **Lo ordena por persona** (AWS Glue): Arma las llaves con las que se busca.
- **La encuentra al instante** (DynamoDB): Siempre se busca por documento. La misma tabla sirve para más países y más calificaciones.
- **Busca y contesta** (AWS Lambda): Da la calificación, o la razón de que no haya.
- **API privada** (API Gateway): Solo se llega desde dentro de la red.
- **Las instituciones**: Una persona a la vez o un archivo con muchas.
- **El cobro, aparte** (Asíncrono): Si el cobro tarda, la respuesta no se atora.

**Por qué así.** La calificación se calcula antes y la API solo la busca: es más rápido y más barato. Si el cálculo falla, la API sigue contestando con la última.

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

**Qué se decidió y por qué**

- **Llaves temporales para instalar**: GitHub pide acceso para cada cambio. No hay una llave guardada que se puedan robar.
- **Un túnel en lugar de una puerta abierta**: Empezamos con una base limitada por dirección y la cambiamos: mismo costo, sin exponerla.
- **Etiquetar después de crear, no bloquear**: No frena a nadie, y se sabe quién creó cada cosa.

**Qué salió mal y cómo se resolvió**

- **Un cambio que habría reemplazado una cuenta**: Cambiar su correo en el código significaba crearla de nuevo. La protección contra el borrado lo frenó.
- **Cuentas nuevas con servicios apagados**: Algunos tardan días en activarse. Quedó una guía con qué revisar.
- **La función de etiquetas se disparaba sola**: Etiquetaba, eso generaba un evento y volvía a empezar. Lo resolvió un filtro por identidad.

**El resultado.** Ningún cambio se aplica sin revisión, y en las cuentas de prueba se sabe quién creó cada recurso. El sistema de etiquetas cuesta menos de un dólar al mes.

**Lo que aprendí.** Hay que proteger contra el borrado lo que duele perder.

Hecho con: AWS Organizations · Terraform · Amazon EventBridge · AWS Lambda

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Quién entra"]
    direction TB
    n_per["Personas<br/>Rol por tiempo limitado"]
    n_git["Despliegue automático<br/>GitHub Actions + OIDC"]
  end
  subgraph z1["Gestión"]
    direction TB
    n_ges["Una cuenta central<br/>AWS Organizations"]
  end
  subgraph z2["Cuentas separadas"]
    direction TB
    n_dev["Desarrollo"]
    n_prod["Producción"]
    n_sand["Pruebas"]
  end
  subgraph z3["Base de cada cuenta"]
    direction TB
    n_red["Su propia red<br/>VPC"]
    n_tun["Acceso sin puertas abiertas<br/>Session Manager"]
    n_tag["Etiqueta de quién lo creó<br/>EventBridge + Lambda"]
  end
  n_per --> n_ges
  n_git --> n_ges
  n_ges --> n_dev
  n_ges --> n_prod
  n_ges --> n_sand
  n_dev --> n_red
  n_prod --> n_red
  n_prod --> n_tun
  n_sand --> n_tag
```

- **Personas** (Rol por tiempo limitado): Cada persona entra con su nombre. El acceso se vence solo.
- **Despliegue automático** (GitHub Actions + OIDC): Sin llaves guardadas. Cada rol acepta un solo repositorio y una sola rama.
- **Una cuenta central** (AWS Organizations): Abre, agrupa y cierra a las demás, y recibe una sola factura.
- **Desarrollo**: Un error aquí no llega a lo que usa la gente.
- **Producción**: Lo que usa la gente. Borrar algo importante pide a una persona.
- **Pruebas**: Para experimentar, con aviso de costo.
- **Su propia red** (VPC): Con rangos que no chocan y la base de datos sin entrada desde internet.
- **Acceso sin puertas abiertas** (Session Manager): Para llegar a la base se abre un túnel temporal. No hay puertos ni llaves SSH.
- **Etiqueta de quién lo creó** (EventBridge + Lambda): Los recursos nuevos de ocho servicios de AWS quedan etiquetados en menos de un minuto. Así se sabe de quién es cada gasto.

**Por qué así.** Con cuentas separadas, un error o un gasto no se contagia. Y como todo es código, abrir y cerrar una se puede repetir: Tomás ya hizo el ciclo completo.

</details>

### Gobierno de datos para una fintech

*Datos de préstamos que revisan su calidad · 2025 – 2026*

**El reto.** Una fintech de préstamos tenía un data lake, pero nada que le avisara si sus datos estaban completos y correctos.

**Qué hice**

- Lideré el proyecto.
- Hicimos un catálogo de cada tabla.
- Describimos cada día la estructura de cada tabla, así un cambio se puede ver.
- Escribimos reglas de calidad que dejan un registro que se puede auditar.
- Hicimos que observe sin detener nada: primero se aprende qué reglas sirven.
- Diseñé la siguiente fase, para que los equipos de negocio encontraran los datos por su cuenta.

**Qué se decidió y por qué**

- **Observar sin detener**: Primero se aprende qué reglas sirven. Detener una carga viene después.
- **Reglas con historia**: Viven en archivos con versiones, así se sabe quién cambió qué.
- **Una lista escrita de tablas críticas**: Cuáles importan lo decide el negocio, no el sistema.

**Qué salió mal y cómo se resolvió**

- **El servicio pide un juego de reglas por tabla**: Escribimos reglas generales que se expanden solas al instalar.
- **El orden importa**: Una regla no se puede crear si su tabla aún no está en el catálogo. Se fijó la secuencia: catálogo, reglas, evaluación.

**El resultado.** Se construyó, se probó y se entregó: los datos se revisan y cada revisión deja un registro que se puede auditar. La siguiente fase, con un portal para encontrar los datos, quedó diseñada.

**Lo que aprendí.** Los datos buenos no bastan si el negocio no los encuentra.

Hecho con: AWS Glue · Data Quality · Pulumi

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["El lago que ya existía"]
    direction TB
    n_s3["Los datos de préstamos<br/>Amazon S3"]
  end
  subgraph z1["Catálogo"]
    direction TB
    n_craw["Mira cada tabla<br/>Glue Crawler"]
    n_cat["Qué hay y qué forma tiene<br/>Glue Data Catalog"]
  end
  subgraph z2["Calidad"]
    direction TB
    n_reg["Las reglas, como código<br/>JSON"]
    n_eva["Las aplica a cada tabla<br/>Glue Data Quality"]
  end
  subgraph z3["Registro"]
    direction TB
    n_log["Qué se revisó y qué salió<br/>CloudWatch"]
  end
  n_s3 --> n_craw
  n_craw --> n_cat
  n_cat --> n_eva
  n_reg --> n_eva
  n_eva --> n_log
```

- **Los datos de préstamos** (Amazon S3): Ya llegaban cada día. No se mueven ni se copian: se revisan donde están.
- **Mira cada tabla** (Glue Crawler): Uno por tabla. Si uno falla, los demás siguen.
- **Qué hay y qué forma tiene** (Glue Data Catalog): Si cambia una columna, aquí se ve. Nunca borra lo que ya estaba descrito.
- **Las reglas, como código** (JSON): Con versiones y revisión. Una regla se reutiliza en muchas tablas.
- **Las aplica a cada tabla** (Glue Data Quality): A una lista explícita de tablas críticas. El sistema no adivina cuáles importan.
- **Qué se revisó y qué salió** (CloudWatch): Tabla, reglas, resultado y error de cada corrida.

**Por qué así.** Primero observa, sin detener nada. Una regla nueva puede estar mal, y parar la operación por ella costaría más que el error que busca.

</details>

### Agentes para una empresa de ciberseguridad

*Muchos clientes, sin mezclar sus datos · 2025*

**El reto.** La misma alerta se explica de una forma a la dirección y de otra a un técnico, y ningún cliente puede ver algo de otro.

**Qué hice**

- Lideré el proyecto: arquitectura y acompañamiento al equipo del cliente.
- Diseñamos tres especialistas: alertas, puntaje y cumplimiento. El de puntaje funcionó en la demostración.
- Pusimos los permisos y el tono como ajustes, fuera del prompt.
- Dejamos módulos de infraestructura reutilizables, para que siguieran por su cuenta.

**Qué se decidió y por qué**

- **Especialistas en lugar de uno que hace todo**: Cada uno se prueba y se mejora por separado.
- **Permisos y tono, fuera del prompt**: Se cambian sin tocar al agente.

**El resultado.** El diseño, la demostración y el manual se entregaron y se aceptaron. En la demostración, con datos de ejemplo, el agente explicó qué significa el puntaje de riesgo y qué hacer primero.

**Lo que aprendí.** Qué datos se pueden ver se decide antes de la IA, nunca lo decide la IA.

Hecho con: Strands Agents · Amazon Bedrock AgentCore · Terraform · AWS Lambda

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Quién pregunta"]
    direction TB
    n_emp["Cada empresa cliente"]
  end
  subgraph z1["Antes de la IA"]
    direction TB
    n_pol["De qué empresa es<br/>AWS Lambda"]
    n_ton["Cómo hablarle<br/>Idioma y nivel"]
  end
  subgraph z2["Un especialista"]
    direction TB
    n_ale["Alertas<br/>Strands"]
    n_pun["Puntaje<br/>Strands"]
    n_cum["Cumplimiento<br/>Strands"]
  end
  subgraph z3["Lo que consulta"]
    direction TB
    n_dat["Solo los datos de esa empresa<br/>Separados por cliente"]
    n_doc["Las guías<br/>RAG"]
  end
  n_emp --> n_pol
  n_pol --> n_ton
  n_ton --> n_ale
  n_ton --> n_pun
  n_ton --> n_cum
  n_ale --> n_dat
  n_pun --> n_dat
  n_cum --> n_doc
```

- **Cada empresa cliente**: Pregunta por sus alertas, su puntaje o su cumplimiento.
- **De qué empresa es** (AWS Lambda): Se decide aquí, en código. El modelo no elige qué datos abre.
- **Cómo hablarle** (Idioma y nivel): Dirección y técnicos necesitan respuestas distintas. Es un ajuste, no un texto en el prompt.
- **Alertas** (Strands): Explica qué pasó y qué tan grave es.
- **Puntaje** (Strands): Explica por qué subió o bajó.
- **Cumplimiento** (Strands): Explica qué falta.
- **Solo los datos de esa empresa** (Separados por cliente): Llegan ya filtrados.
- **Las guías** (RAG): Para explicar con la fuente correcta.

**Por qué así.** Con muchos clientes en el mismo sistema, el error grave es mezclarlos. Por eso la identidad se resuelve antes de la IA.

</details>

### Agente de quejas para una fintech regulada

*Un diseño: la seguridad fue primero · 2026 · Diseño de arquitectura*

**El reto.** Llegaban mezcladas las quejas de personas y de empresas, con reglas distintas. Un chatbot sin controles no era opción.

**Qué hice**

- Diseñé la arquitectura, la seguridad, el plan y la propuesta.
- Quité los datos personales antes del modelo: lo que no entra no se filtra.
- Calculé la confianza en código, para que el modelo no decida si se cree a sí mismo.
- Agregué un interruptor que manda todo a personas si algo sale mal, y un tope de gasto.

**Qué se decidió y por qué**

- **Un agente con cuatro herramientas**: El flujo es corto. Varios agentes habrían sido más difíciles de auditar.
- **Más exigencia con empresas**: Ahí un error cuesta más, así que pasa antes a una persona.
- **Partes que se pueden quitar**: El cliente ajusta el alcance sin romper la base.

**El resultado.** Una arquitectura completa, con más de 30 amenazas revisadas, una guía para 12 tipos de incidente y el plan de trabajo.

**Lo que aprendí.** En un sector regulado, la seguridad se diseña primero y con el equipo de seguridad del cliente en la mesa.

Hecho con: Amazon Bedrock AgentCore · Bedrock Guardrails · Amazon Comprehend · MCP · Terraform

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["Entrada segura"]
    direction TB
    n_mesa["Un ticket nuevo<br/>Mesa de ayuda"]
    n_waf["Revisa quién llama<br/>WAF + API Gateway"]
  end
  subgraph z1["Antes de la IA"]
    direction TB
    n_pii["Tapa los datos personales<br/>Amazon Comprehend"]
    n_cola["Fila<br/>Amazon SQS"]
  end
  subgraph z2["Agente"]
    direction TB
    n_ag["Clasifica y responde<br/>Strands + AgentCore"]
    n_kb["Busca en lo oficial<br/>Bedrock Knowledge Base"]
  end
  subgraph z3["¿Qué tan seguro está?"]
    direction TB
    n_conf["Lo decide el código<br/>Confianza en código"]
  end
  subgraph z4["Dos salidas"]
    direction TB
    n_resp["Responde<br/>Guardrails"]
    n_per["Lo pasa a una persona"]
  end
  n_mesa --> n_waf
  n_waf --> n_pii
  n_pii --> n_cola
  n_cola --> n_ag
  n_ag --> n_kb
  n_ag --> n_conf
  n_conf --> n_resp
  n_conf --> n_per
```

- **Un ticket nuevo** (Mesa de ayuda): Quejas y solicitudes de personas y de empresas, todas mezcladas.
- **Revisa quién llama** (WAF + API Gateway): Comprueba la firma y rechaza los mensajes viejos.
- **Tapa los datos personales** (Amazon Comprehend): Tarjeta, identificación y teléfono se cambian por una marca. Lo que no entra no se filtra.
- **Fila** (Amazon SQS): Si algo falla, el ticket no se pierde.
- **Clasifica y responde** (Strands + AgentCore): Cuatro herramientas: clasificar, buscar, responder y escalar.
- **Busca en lo oficial** (Bedrock Knowledge Base): Con un filtro, para que a una persona no le toque una regla de empresas.
- **Lo decide el código** (Confianza en código): El modelo no decide si se cree a sí mismo. Con empresas, la vara es más alta.
- **Responde** (Guardrails): La respuesta se revisa una vez más antes de salir.
- **Lo pasa a una persona**: Con un resumen, para que no empiece de cero.

**Por qué así.** En una empresa regulada, la seguridad se diseña primero y con el equipo de seguridad en la mesa.

</details>

### Embudo de inversionistas por etapas

*Un diseño por etapas: gasta solo cuando el interés es serio · 2026 · Diseño de arquitectura*

**El reto.** Hay que saber pronto quién va en serio, sin gastar en todos y sin pedir datos delicados antes de tiempo.

**Qué hice**

- Diseñé la arquitectura y tomé las decisiones. El sitio lo programó sobre todo otra persona del equipo.
- Ordené los pasos por costo: primero reglas, luego IA y al final el buró de crédito.
- Hice que cada calificación traiga sus razones por escrito.
- Dejé en manos de una persona lo dudoso y el cierre.

**Qué se decidió y por qué**

- **De lo gratis a lo caro**: El buró nunca se consulta con una solicitud recién enviada.
- **Una IA que ve la página, y no solo un lector de texto**: Cada banco entrega sus estados de cuenta con un formato distinto.
- **No medir a un inversionista como deudor**: Aporta capital, no pide un crédito. Por eso se descartó el puntaje de crédito clásico.
- **Un intermediario, y no un contrato directo con el buró**: La empresa no es una institución financiera.

**Qué podía fallar y cómo lo resuelve el diseño**

- **Un documento alterado**: Se propuso revisar que los saldos cuadren y compararlos con otras fuentes. Lo dudoso pasa a una persona.
- **Dónde termina «alta» y empieza «media»**: Esos límites se tienen que ajustar con casos reales. Por eso cada calificación muestra sus razones y siempre cierra una persona.

**El resultado.** La entrada web quedó construida, con la cuenta, la solicitud, el aviso de privacidad y la agenda, y pasó sus 60 comprobaciones en desarrollo. Leer documentos, consultar el buró y calificar son parte del diseño.

**Lo que aprendí.** Haz primero las preguntas baratas. Las caras son para quien llega hasta ahí.

Hecho con: Amazon Bedrock · AWS Lambda · DynamoDB · Amazon Cognito · AWS KMS · AWS Lake Formation · Amazon QuickSight

<details><summary>Cómo está construido</summary>

```mermaid
flowchart LR
  subgraph z0["La entrada"]
    direction TB
    n_web["Solicitud y permiso<br/>Sitio web + Cognito"]
    n_sol["Guarda la solicitud<br/>Lambda + DynamoDB"]
  end
  subgraph z1["Gratis o casi"]
    direction TB
    n_fil["Primer filtro<br/>Reglas"]
    n_mot["Resume la motivación<br/>Amazon Bedrock"]
  end
  subgraph z2["Si va en serio"]
    direction TB
    n_est["Lee el estado de cuenta<br/>Claude + Bedrock"]
    n_bur["Consulta el buró<br/>Con un intermediario"]
  end
  subgraph z3["La decisión"]
    direction TB
    n_cal["Alta, media o baja<br/>Motor de reglas"]
    n_per["Cierra una persona<br/>QuickSight + CRM"]
  end
  n_web --> n_sol
  n_sol --> n_fil
  n_fil --> n_mot
  n_mot --> n_est
  n_est --> n_bur
  n_bur --> n_cal
  n_cal --> n_per
```

- **Solicitud y permiso** (Sitio web + Cognito): La persona crea su cuenta, lee el aviso de privacidad y manda sus datos.
- **Guarda la solicitud** (Lambda + DynamoDB): Con el registro de lo que se autorizó.
- **Primer filtro** (Reglas): Reglas simples, sin costo por cada solicitud.
- **Resume la motivación** (Amazon Bedrock): Para que quien revisa entienda rápido qué busca la persona.
- **Lee el estado de cuenta** (Claude + Bedrock): Dice qué tan seguro está de cada dato. Lo dudoso va con una persona.
- **Consulta el buró** (Con un intermediario): Es el último gasto, y solo con autorización de la persona.
- **Alta, media o baja** (Motor de reglas): Con las razones por escrito, para poder explicarla.
- **Cierra una persona** (QuickSight + CRM): Ve el caso completo y decide.

**Por qué así.** Cada paso cuesta más que el anterior, así que cada paso tiene que ganarse el siguiente. Y una calificación sin razones no le sirve a quien decide.

</details>
