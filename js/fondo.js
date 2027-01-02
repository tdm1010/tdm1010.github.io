// El fondo de cada proyecto: qué se eligió y contra qué (d) y qué salió mal y cómo se resolvió (p). Si Tomás lo contó, también lo más difícil (m). Lo usan la ficha y las notas del chat.
// Cada renglón: [[título en, es], [explicación en, es]]. Solo lo que se puede sostener; sin clientes, montos de nadie ni debilidades de seguridad.
(g => {
const F = {
 meters:{m:['To find where a number stopped matching. While the new pipeline was being built, the old one kept losing information, and I had to compare layer by layer and table by table until I reached the cause. Sometimes it was an aggregation, and sometimes the file had already arrived wrong.','Encontrar dónde dejaba de cuadrar un número. Mientras se construía el pipeline nuevo, el anterior seguía perdiendo información, y había que comparar capa por capa y tabla por tabla hasta llegar a la causa. A veces era una agregación, y a veces el archivo ya había llegado mal.'],
  d:[
  [['Keep everything first, and clean it later','Primero guardar todo, y limpiar después'],['The raw layer receives each file without checking if it is repeated. If something doesn’t match later, the original is there to compare.','La capa raw recibe cada archivo sin revisar si está repetido. Si algo no cuadra después, ahí está el original para comparar.']],
  [['The time of the reading is part of the ID','La hora de la lectura es parte del identificador'],['The same meter can’t have two readings at the same moment. With the meter, the contract and the time, each reading is unique.','Un mismo medidor no puede tener dos lecturas en el mismo momento. Con el medidor, el contrato y la hora, cada lectura es única.']],
  [['Add up in steps','Sumar por pasos'],['From 5 to 15 minutes, from 15 minutes to the hour and from the hour to the day. Each layer starts from one that was already checked.','De 5 a 15 minutos, de 15 minutos a la hora y de la hora al día. Cada capa parte de una que ya se revisó.']]],
  p:[
  [['A table with 3 billion rows','Una tabla con 3 mil millones de filas'],['The raw layer was heavy and hard to maintain. Bronze keeps only the unique readings, so the next layers work with less data.','La capa raw era pesada y difícil de mantener. Bronze guarda solo las lecturas únicas, y así las capas que siguen trabajan con menos datos.']],
  [['Homes that also produce energy','Casas que también producen energía'],['Their meters measure in two directions. One of the many rules separates what they take from the grid and what they give back.','Sus medidores miden en dos sentidos. Una de las muchas reglas separa lo que toman de la red y lo que le entregan.']],
  [['Changing a pipeline that is being used','Cambiar un pipeline que se está usando'],['The changes went to production at night with GitLab, and the data was moved to the new tables.','Los cambios salían a producción de noche con GitLab, y los datos se movían a las tablas nuevas.']]]},
 docs:{m:['To reach the precision that was needed. The vectors had to be made to measure, with Python and PySpark, until the search found the right passage for each question.','Llegar a la precisión que se necesitaba. Los vectores se tuvieron que hacer a la medida, con Python y PySpark, hasta que la búsqueda encontrara el párrafo correcto para cada pregunta.'],
  d:[
  [['Our own pipeline','Un pipeline propio'],['The company wanted to control how each document was read and how precise the search was. With its own code, every step can be seen and changed.','La empresa quería controlar cómo se leía cada documento y qué tan precisa era la búsqueda. Con código propio, cada paso se puede ver y cambiar.']],
  [['Separate modules','Módulos separados'],['A page of Confluence and a slide don’t need the same steps. Each type of document uses the modules it needs, and a new format doesn’t touch the others.','Una página de Confluence y una lámina no necesitan los mismos pasos. Cada tipo de documento usa los módulos que necesita, y un formato nuevo no toca a los demás.']],
  [['Metadata next to each passage','Metadatos junto a cada párrafo'],['They narrow the search before comparing meanings, so it answers faster.','Reducen dónde buscar antes de comparar significados, y así contesta más rápido.']]],
  p:[
  [['The tables and images in Word and PDF','Las tablas y las imágenes de Word y PDF'],['Each one has its own module: one keeps the rows and columns of a table, and another takes the text out of the images with OCR.','Cada una tiene su módulo: uno conserva los renglones y columnas de la tabla, y otro saca el texto de las imágenes con OCR.']],
  [['Text out of order','Texto desordenado'],['The models of that time didn’t understand loose or disordered sentences. The text is put in order before it is split.','Los modelos de ese momento no entendían oraciones sueltas o desordenadas. El texto se ordena antes de partirlo.']],
  [['Confluence came as HTML','Confluence venía en HTML'],['The model could read it, but with too much noise. It is filtered and cleaned first, so only the content remains.','El modelo lo podía leer, pero con demasiado ruido. Primero se filtra y se limpia, para que solo quede el contenido.']]]},
 virus:{m:['The network. The application had to talk to the models in Databricks and to the lab’s servers, and each one lived in a different account of the company, with very strict security. The connection was made through shared private networks (VPC).','La red. La aplicación tenía que hablar con los modelos de Databricks y con los servidores del laboratorio, y cada uno vivía en una cuenta distinta de la empresa, con una seguridad muy estricta. La conexión se hizo por redes privadas compartidas (VPC).'],
  d:[
  [['Separate modules','Módulos separados'],['Receiving photos, processing them and reading results are separate parts. The model can change without touching how the lab sends its photos.','Recibir fotos, procesarlas y consultar resultados son partes separadas. El modelo puede cambiar sin tocar cómo manda sus fotos el laboratorio.']],
  [['A temporary link to upload each photo','Un enlace temporal para subir cada foto'],['It is the safe way for an outside system to upload and read files in S3 on its own. Each link works for a single photo and we control when it expires.','Es la forma segura de que un sistema externo suba y lea archivos en S3 por su cuenta. Cada enlace sirve para una sola foto y nosotros controlamos cuándo vence.']],
  [['Its own database for the results','Una base propia para los resultados'],['The lab checks results many times. Reading them from a transactional database is more efficient than asking Databricks each time.','El laboratorio consulta los resultados muchas veces. Leerlos de una base transaccional es más eficiente que preguntarle a Databricks cada vez.']],
  [['The manual label next to the model’s','La etiqueta manual junto a la del modelo'],['Keeping both makes it possible to compare them and know how often the model is right.','Guardar las dos permite compararlas y saber qué tanto acierta el modelo.']]],
  p:[
  [['The lab’s rules weren’t steps yet','Las reglas del laboratorio todavía no eran pasos'],['How many positives make a quadrant positive, and how many quadrants make a plate positive. We defined it with the client and each rule became a step of the process.','Cuántos positivos hacen positivo a un cuadrante, y cuántos cuadrantes a un plato. Lo definimos con el cliente y cada regla quedó como un paso del proceso.']],
  [['A photo can fail halfway','Una foto puede fallar a medio camino'],['What fails goes to a separate queue (DLQ) and is written down in the database, so it can be reviewed without stopping the rest.','Lo que falla se va a una cola aparte (DLQ) y queda anotado en la base, para revisarlo sin detener lo demás.']]]},
 studies:{m:['Understanding the model. USDM has more than 100 tables and more than 1,000 variables, and I had no background in clinical studies. It was also the first time I saw a model of instances: the same table can hold the country of a study, the address of an organization or the place of a visit. I had to stop thinking in tables and start thinking in what each row represents.','Entender el modelo. USDM tiene más de 100 tablas y más de 1,000 variables, y yo no venía del mundo de los estudios clínicos. También fue la primera vez que vi un modelo de instancias: la misma tabla puede guardar el país de un estudio, la dirección de una organización o el lugar de una visita. Tuve que dejar de pensar en tablas y empezar a pensar en qué representa cada renglón.'],
  d:[
  [['A new model, and not a patch on the old one','Un modelo nuevo, y no un parche al anterior'],['The earlier tables weren’t designed around a standard. The new model follows USDM from the start and takes from the old one only the data.','Las tablas anteriores no se pensaron alrededor de un estándar. El modelo nuevo sigue USDM desde el inicio y del anterior solo toma los datos.']],
  [['Simulate before building','Simular antes de construir'],['With a model this large, it’s hard to agree on something nobody can see. The simulator produced sample JSON files and tables in Excel, and we reviewed the rules on those.','Con un modelo tan grande, es difícil acordar algo que nadie puede ver. El simulador producía archivos JSON y tablas en Excel, y sobre eso se revisaban las reglas.']],
  [['One builder for each entity','Un constructor por entidad'],['Each part of the standard has its own rules and its own versions. It can be corrected and tested without touching the others.','Cada parte del estándar tiene sus reglas y sus versiones. Se puede corregir y probar sin tocar las demás.']],
  [['Process only what’s needed','Procesar solo lo que toca'],['A master table says which studies are active. Without it, each run would rebuild or update everything.','Una tabla maestra dice qué estudios se están manejando. Sin ella, cada corrida tendría que construir o actualizar todo.']],
  [['Two deliveries with the same content','Dos entregas con el mismo contenido'],['The JSON file is for sharing with other systems. The tables are for querying.','El archivo JSON sirve para compartir con otros sistemas. Las tablas sirven para consultar.']]],
  p:[
  [['The earlier tables had no documentation','Las tablas anteriores no tenían documentación'],['We went field by field, with a person from the business, until we knew what each one meant and where it belonged in the standard.','Fuimos campo por campo, con una persona del negocio, hasta saber qué significaba cada uno y qué lugar le tocaba en el estándar.']],
  [['The same idea came written in many ways','La misma idea venía escrita de muchas formas'],['A study can run in a country, a region or the whole world, and each one has its official code. I built lookup tables that translate each value: places, visits, groups, conditions and types of medicine.','Un estudio puede correr en un país, una región o todo el mundo, y cada uno tiene su código oficial. Armé tablas de consulta que traducen cada valor: lugares, visitas, grupos, condiciones y tipos de medicamento.']],
  [['The rules changed along the way','Las reglas cambiaban en el camino'],['The mapping took months and each review moved something. I designed version control for the changes, so we always knew which rule was current.','El mapeo tomó meses y cada revisión movía algo. Diseñé un control de versiones de los cambios, para saber siempre qué regla estaba vigente.']]]},
 diagnose:{m:['The hardest part is always connecting to production systems in a safe and efficient way. Reaching the sources so you can monitor them is not simple. That’s why I designed a simulated source that answers like a real system, and an agent that only reads and notifies.','Lo más difícil es siempre conectar los sistemas en producción de forma segura y eficiente. Llegar a las fuentes para poder vigilarlas no es sencillo. Por eso diseñé una fuente simulada que contesta como un sistema de verdad, y un agente que solo lee y avisa.'],
  d:[
  [['Two ways in','Dos formas de entrar'],['If it only started with an error, it would never see a silent failure. That’s why it also does a round every hour.','Si solo entrara con un error, nunca vería una falla silenciosa. Por eso también hace una ronda cada hora.']],
  [['Few tools, and none to fix things','Pocas herramientas, y ninguna para arreglar'],['It can read logs, code, files and warehouse records, and send a card. A person decides on the fix.','Puede leer registros, código, archivos y lo que anota el almacén, y mandar una tarjeta. El arreglo lo decide una persona.']],
  [['EMR Serverless, and not an EMR cluster','EMR Serverless, y no un clúster de EMR'],['A cluster that is always on charges even when nothing runs, and someone has to manage it. This one starts with the job and switches off when it ends.','Un clúster siempre encendido cobra aunque no corra nada, y alguien lo tiene que administrar. Este arranca con el trabajo y se apaga al terminar.']],
  [['Redshift Serverless, and not a fixed one','Redshift Serverless, y no uno fijo'],['The same reason: you pay for the queries and there is no cluster to look after.','La misma razón: se paga por las consultas y no hay un clúster que cuidar.']],
  [['Airflow in Docker, and not the managed one','Airflow en Docker, y no el administrado'],['Amazon’s managed version (MWAA) charges all the time. For a proof of concept, a container was enough.','La versión administrada de Amazon (MWAA) cobra todo el tiempo. Para una prueba de concepto, bastaba un contenedor.']]],
 p:[
  [['There was no data source we could use','No había una fuente de datos que se pudiera usar'],['We built a simulated one: a Lambda function behind API Gateway, which answers like a real system. It gives good data or data with a failure on purpose. That way we could test without touching real data.','Se construyó una simulada: una función de Lambda detrás de API Gateway, que contesta como un sistema de verdad. Da datos buenos o con una falla a propósito. Así se pudo probar sin tocar datos reales.']]]},
 health:{d:[
  [['One small model, chosen by testing','Un modelo pequeño, elegido con pruebas'],['We compared several in our own test. The open model that won got 91% of the points at a fraction of a cent per answer. The others cost 4 to 19 times more and scored lower.','Comparamos varios en una prueba propia. El modelo abierto que ganó sacó 91 % de los puntos por una fracción de centavo por respuesta. Los otros costaban de 4 a 19 veces más y sacaron menos.']],
  [['Guide first, sell later','Orientar primero, vender después'],['The delicate part goes first: guiding well. Selling and paying were designed as a later stage.','Primero va lo delicado: orientar bien. Vender y cobrar se diseñaron como una etapa posterior.']],
  [['Permissions per person, in AWS','Permisos por persona, en AWS'],['The model can’t mix two people because it can’t read what AWS doesn’t give it.','El modelo no puede mezclar a dos personas porque no puede leer lo que AWS no le da.']],
  [['The catalog as a file and not as a database','El catálogo como archivo y no como base'],['People write with typos, and you have to search for what is similar, not what is identical.','La gente escribe con errores, y hay que buscar lo parecido, no lo idéntico.']]],
 p:[
  [['It made up brands','Inventó marcas'],['It had no catalog. We connected it, and now the code blocks any brand that isn’t in it.','No tenía catálogo. Se conectó, y ahora el código bloquea cualquier marca que no esté ahí.']],
  [['The right document didn’t show up','El documento correcto no aparecía'],['A general summary covered it. It came up in 23% of the test questions. With a second search, only on our own notes, it rose to about 80%.','Un resumen general lo tapaba. Salía en 23 % de las preguntas de prueba. Con una segunda búsqueda, solo en las fichas propias, subió a cerca de 80 %.']],
  [['It got alarmed too much','Se alarmaba de más'],['Some doubts set off an emergency that wasn’t one. We graded the alarms, and the emergency message is now set by the code.','Algunas dudas disparaban una urgencia que no era. Se graduaron las alarmas, y el mensaje de urgencia lo pone el código.']],
  [['A retry lost messages','Un reintento perdía mensajes'],['They were marked as seen at the start. Now there are two steps: in progress and done.','Se marcaban como vistos al empezar. Ahora hay dos pasos: en curso y hecho.']]]},
 pharmacy:{d:[
  [['Export a backup instead of connecting','Exportar un respaldo en lugar de conectarse'],['No network was opened and no password was used. And it leaves a copy.','No se abrió red ni se usó contraseña. Y deja una copia.']],
  [['Pay per query, not for a cluster','Pagar por consulta, no por un clúster'],['We estimated the data for the next few years, and it was medium-sized: it didn’t justify something always on.','Estimamos los datos de los próximos años y eran medianos: no justificaban algo siempre prendido.']],
  [['Only the catalog at the start','Solo el catálogo al inicio'],['Sales, customers and prescriptions bring legal obligations. What nobody needs yet doesn’t get copied.','Ventas, clientes y recetas traen obligaciones legales. Lo que nadie necesita todavía no se copia.']]],
 p:[
  [['The export failed and everything looked fine','La exportación fallaba y todo parecía bien'],['We added a check: if it doesn’t finish completely, the deployment fails.','Se agregó una comprobación: si no termina completa, el despliegue falla.']],
  [['The registry contradicted itself','El registro se contradecía'],['The same substance appeared with and without a prescription. The majority wins, and if there is a tie, it asks for a prescription.','Una misma sustancia salía con receta y sin receta. Gana la mayoría y, si hay empate, se pide receta.']],
  [['The same brand, written in several ways','La misma marca, escrita de varias formas'],['The most registered form is used.','Se usa la forma más registrada.']]]},
 analyst:{d:[
  [['One adapter per channel','Un adaptador por canal'],['The agent never knows whether it is being spoken to from Teams or WhatsApp. Adding a channel doesn’t touch it.','El agente nunca sabe si le hablan por Teams o por WhatsApp. Sumar un canal no lo toca.']],
  [['Permissions by labels','Permisos por etiquetas'],['Three rules replace more than 18, and a new table only needs its label.','Tres reglas reemplazan más de 18, y una tabla nueva solo necesita su etiqueta.']],
  [['One database per company','Una base por empresa'],['It is easier to understand and audit than a shared table with a filter.','Es más fácil de entender y de auditar que una tabla compartida con un filtro.']],
  [['Buttons that don’t call the AI','Botones que no llaman a la IA'],['Sorting or changing page uses what was already queried. It costs almost nothing.','Ordenar o cambiar de página usa lo ya consultado. Cuesta casi nada.']]],
 p:[
  [['The permissions weren’t being applied','Los permisos no se estaban aplicando'],['The service comes with an inherited permission that lets everyone through. It was removed from every database and table, and then tested case by case.','El servicio trae un permiso heredado que deja pasar a todos. Se quitó de cada base y cada tabla, y después se probó caso por caso.']],
  [['The AI made up calls to its tools','La IA inventaba llamadas a sus herramientas'],['They were declared in a way the framework didn’t recognize. The declaration was corrected.','Estaban declaradas de una forma que el framework no reconocía. Se corrigió la declaración.']],
  [['Slow queries','Consultas lentas'],['We gave it the valid ways of joining the tables, so it doesn’t have to guess them.','Se le dieron las formas válidas de unir las tablas, para que no las adivine.']]]},
 voice:{d:[
  [['A copy of the real product','Una copia del producto real'],['With its code and its prompts. Testing the model on its own says little about how it will do in the product.','Con su código y sus prompts. Probar el modelo solo dice poco de cómo le irá en el producto.']],
  [['Two rounds','Dos rondas'],['40 conversations for all five and 700 for the finalists: you spend only where there is doubt.','40 conversaciones para los cinco y 700 para los finalistas: solo se gasta donde hay duda.']],
  [['Measure hits and misses separately','Medir aciertos y fallas por separado'],['A single average hid that the cheaper model detected fewer mistakes.','Un solo promedio escondía que el modelo más barato detectaba menos errores.']]],
 p:[
  [['The times came out inflated','Los tiempos salían inflados'],['The limit on simultaneous requests was applied in the wrong place. It was corrected and measured again.','El límite de peticiones a la vez se aplicaba en el lugar equivocado. Se corrigió y se volvió a medir.']],
  [['The product changed models without warning','El producto cambiaba de modelo sin avisar'],['After three failures it jumped to another one. In the test it was turned off, and we reported it.','Tras tres fallas saltaba a otro. En la prueba se apagó, y lo reportamos.']],
  [['The first savings figure was too optimistic','La primera cifra de ahorro era muy optimista'],['It included the usage of another product. We corrected it before delivering.','Incluía el consumo de otro producto. La corregimos antes de entregar.']]]},
 checkup:{d:[
  [['History in the clean layer','La historia, en la capa limpia'],['An auditor needs understandable data with all its changes, not the raw file.','A un auditor le sirve el dato entendible y con todos sus cambios, no el archivo crudo.']],
  [['Pay per query instead of a warehouse','Pagar por consulta en lugar de un almacén'],['There were few users. The other option stayed open for when they grow.','Había pocos usuarios. La otra opción quedó abierta para cuando crezcan.']],
  [['The one that costs less to maintain','La que cuesta menos mantener'],['For documents I first recommended the cheapest option. We ended up with the connector, because it needs less looking after.','Para los documentos recomendé primero la opción más barata. Quedó el conector, porque pide menos cuidado.']]],
 p:[
  [['There were no volumes','No había volúmenes'],['Instead of making them up, I left three scenarios that can be edited.','En lugar de inventarlos, dejé tres escenarios que se pueden editar.']],
  [['The plan didn’t fit','El plan no cabía'],['In 20 weeks the team was over 100% of its capacity. By crossing the plan with the document, it went to 22.','En 20 semanas el equipo pasaba de 100 % de su capacidad. Al cruzar el plan con el documento, quedó en 22.']],
  [['Two documents contradicted each other','Dos documentos se contradecían'],['I delivered an appendix with each difference and the change it needed.','Entregué un anexo con cada diferencia y el cambio que pedía.']]]},
 accounts:{d:[
  [['Temporary keys for deploying','Llaves temporales para instalar'],['GitHub asks for access for each change. There is no stored key that can be stolen.','GitHub pide acceso para cada cambio. No hay una llave guardada que se puedan robar.']],
  [['A tunnel instead of an open door','Un túnel en lugar de una puerta abierta'],['We started with a database limited by address and changed it: same cost, with no exposure.','Empezamos con una base limitada por dirección y la cambiamos: mismo costo, sin exponerla.']],
  [['Label after creating, not block','Etiquetar después de crear, no bloquear'],['It doesn’t slow anyone down, and you know who created each thing.','No frena a nadie, y se sabe quién creó cada cosa.']]],
 p:[
  [['A change that would have replaced an account','Un cambio que habría reemplazado una cuenta'],['Changing its email in the code meant creating it again. The protection against deletion stopped it.','Cambiar su correo en el código significaba crearla de nuevo. La protección contra el borrado lo frenó.']],
  [['New accounts with services turned off','Cuentas nuevas con servicios apagados'],['Some take days to activate. We left a guide with what to check.','Algunos tardan días en activarse. Quedó una guía con qué revisar.']],
  [['The labeling function triggered itself','La función de etiquetas se disparaba sola'],['It labeled, that generated an event, and it started again. A filter by identity solved it.','Etiquetaba, eso generaba un evento y volvía a empezar. Lo resolvió un filtro por identidad.']]]},
 costs:{d:[
  [['The official AWS dashboards','Los tableros oficiales de AWS'],['They are maintained by AWS. The effort goes into understanding the spending, not into drawing charts.','Los mantiene AWS. El esfuerzo se va en entender el gasto, no en dibujar gráficas.']],
  [['Rehearse in our own account','Ensayar en una cuenta propia'],['The permission errors came up at home and not in the client’s account.','Los errores de permisos salieron en casa y no en la cuenta del cliente.']],
  [['Don’t promise real time','No prometer tiempo real'],['AWS takes about a day to settle the spending. Promising more would have been false.','AWS tarda cerca de un día en asentar el gasto. Prometer más habría sido falso.']]],
 p:[
  [['There was no history','No había historia'],['The detail starts on the day it is activated. For the past, there is another source with less detail.','El detalle empieza el día en que se activa. Para lo anterior hay otra fuente, con menos detalle.']],
  [['The dashboard cost more than what it watched','El tablero costaba más que lo que vigilaba'],['In the test account, when the free period ended. We turned it off, and that is where the daily email came from.','En la cuenta de pruebas, al acabar el periodo gratis. Se apagó, y de ahí salió el correo diario.']],
  [['The deployment got stuck','El despliegue se atoraba'],['A permission was missing for one path. It was added, without giving administrator access.','Faltaba un permiso para una ruta. Se agregó, sin dar acceso de administrador.']]]},
 ecommerce:{d:[
  [['One tool per source','Una herramienta por fuente'],['A small function for the app, a copy of changes for the database and a connector for the CRM.','Una función pequeña para la app, una copia de cambios para la base y un conector para el CRM.']],
  [['Pay per query','Pagar por consulta'],['There is no cluster to keep on.','No hay un clúster que mantener prendido.']],
  [['Separate who creates from who deploys','Separar a quien crea de quien instala'],['The high permissions are used only once. After that, each change goes in with limited ones.','Los permisos altos se usan una sola vez. Después, cada cambio entra con permisos acotados.']]],
 p:[
  [['Columns with coded names','Columnas con nombres en clave'],['And they changed. We made a tool that reads the structure and gives them back their readable name.','Y cambiaban. Se hizo una utilidad que lee la estructura y les regresa su nombre legible.']],
  [['It failed even with the right permissions','Fallaba aun con los permisos correctos'],['Permission was missing in the second layer, the one for the data. Having one isn’t enough.','Faltaba el permiso en la segunda capa, la de los datos. No basta con tener uno.']],
  [['Schedules out of step','Horarios corridos'],['Because of the scheduler’s time zone. It is now written explicitly.','Por la zona horaria del programador. Ahora está escrita.']]]},
 fintech:{d:[
  [['Observe without stopping','Observar sin detener'],['First you learn which rules are good. Stopping a load comes later.','Primero se aprende qué reglas sirven. Detener una carga viene después.']],
  [['Rules with history','Reglas con historia'],['They live in files with versions, so you know who changed what.','Viven en archivos con versiones, así se sabe quién cambió qué.']],
  [['A written list of critical tables','Una lista escrita de tablas críticas'],['The business decides which ones matter, not the system.','Cuáles importan lo decide el negocio, no el sistema.']]],
 p:[
  [['The service asks for one set of rules per table','El servicio pide un juego de reglas por tabla'],['We wrote general rules that expand on their own when deploying.','Escribimos reglas generales que se expanden solas al instalar.']],
  [['Order matters','El orden importa'],['A rule can’t be created if its table isn’t in the catalog yet. The sequence was fixed: catalog, rules, evaluation.','Una regla no se puede crear si su tabla aún no está en el catálogo. Se fijó la secuencia: catálogo, reglas, evaluación.']]]},
 scoring:{d:[
  [['Data in motion, not by files','Datos en movimiento, no por archivos'],['The person is waiting. The limit was 10 minutes.','La persona está esperando. El límite era de 10 minutos.']],
  [['Two separate paths','Dos caminos separados'],['One for a single person and another for large lists: they have different times.','Uno para una sola persona y otro para listas grandes: tienen tiempos distintos.']],
  [['Charging apart from scoring','Cobrar aparte de calificar'],['If billing is slow, the answer doesn’t wait.','Si la facturación tarda, la respuesta no espera.']],
  [['Also keep the original data','Guardar también el dato original'],['If the model changes, it can be calculated again.','Si cambia el modelo, se puede volver a calcular.']]],
 p:[
  [['Computing power almost instantly','Cómputo casi al instante'],['The hard part was having enough within the limit. It was solved with entry by events and machines that grow on their own.','Lo difícil era tenerlo dentro del límite. Se resolvió con entrada por eventos y máquinas que crecen solas.']],
  [['Very delicate data','Datos muy delicados'],['They are encrypted from the phone and stay encrypted.','Van cifrados desde el teléfono y se quedan cifrados.']]]},
 credit:{d:[
  [['Calculate before, not when asked','Calcular antes, no al preguntar'],['The base data doesn’t change every minute. This way, answering is only a quick read.','Los datos base no cambian cada minuto. Así, contestar es solo una lectura rápida.']],
  [['A private API','Una API privada'],['It is only used by systems inside the network.','Solo la usan sistemas dentro de la red.']],
  [['Say why there is no score','Decir por qué no hay calificación'],['If someone can’t be scored, the answer explains the reason instead of returning empty.','Si a alguien no se le puede calificar, la respuesta dice la razón en lugar de regresar vacía.']]],
 p:[
  [['Reaching the company’s systems from the cloud','Llegar a los sistemas de la empresa desde la nube'],['It took weeks of network rules in each environment. It is what is most underestimated.','Tomó semanas de reglas de red en cada ambiente. Es lo que más se subestima.']],
  [['Charging what shouldn’t be charged','Cobrar lo que no toca'],['An automatic check could generate a charge. Now it is billed only if the one asking is registered.','Una revisión automática podía generar un cobro. Ahora solo se factura si quien pregunta está dado de alta.']]]},
 mlops:{d:[
  [['Move the model, not train it again','Mover el modelo, no volver a entrenarlo'],['What was tested is what gets used.','Lo que se probó es lo que se usa.']],
  [['Settings instead of code','Ajustes en lugar de código'],['Adding a model means declaring its tables and variables.','Agregar un modelo es declarar sus tablas y sus variables.']],
  [['Process only what changed','Procesar solo lo que cambió'],['There are tens of millions of people: recalculating everyone every time doesn’t make sense.','Son decenas de millones de personas: no tiene sentido recalcular a todas cada vez.']]],
 p:[
  [['Empty values hid changes','Los valores vacíos escondían cambios'],['The comparison didn’t treat two empty values as equal. Another way of comparing was used.','La comparación no trataba dos vacíos como iguales. Se cambió la forma de comparar.']],
  [['Libraries that didn’t match','Librerías que no coincidían'],['Between training and use. The model registry warned about it.','Entre el entrenamiento y el uso. El registro de modelos lo avisó.']]]},
 cicd:{d:[
  [['One branch per environment','Una rama por ambiente'],['The history says what is in each place.','El historial dice qué hay en cada lugar.']],
  [['The tool that was already approved','La herramienta que ya estaba aprobada'],['Jenkins had already been audited. A newer one would have needed to start over.','Jenkins ya estaba auditado. Una más nueva habría tenido que empezar de cero.']],
  [['Review by another person','Revisión de otra persona'],['Before testing and before production.','Antes de pruebas y antes de producción.']]],
 p:[
  [['Databricks wasn’t connected to the repository','Databricks no estaba conectado al repositorio'],['The first step was done by hand, always in the same way. From there on, everything was automated.','El primer paso se hacía a mano, siempre igual. De ahí en adelante, todo quedó automático.']],
  [['It couldn’t see the models','No veía los modelos'],['The deployment user was missing read permission. It is now granted when a model is registered.','Al usuario de despliegue le faltaba permiso de lectura. Ahora se le da al registrar un modelo.']]]},
 fast:{d:[
  [['Rewrite and not just move','Reescribir y no solo mover'],['The same code in the cloud would still use a single machine.','El mismo código en la nube seguiría usando una sola máquina.']],
  [['Migrate in stages','Migrar por etapas'],['In the order of the analysis: load, one variable at a time, all together and groups.','En el orden del análisis: carga, una variable a la vez, todas juntas y grupos.']]]},
 forecast:{d:[
  [['Not only the past','No solo el pasado'],['Prices and contracts explain a good part of the movement, so the models look at them too.','Precios y contratos explican buena parte del movimiento, así que los modelos también los miran.']],
  [['Several futures instead of one number','Varios futuros en lugar de un número'],['What matters is the risk of going over the limit.','Lo que importa es el riesgo de pasar el límite.']]]},
 qa:{d:[
  [['A fixed format instead of free text','Un formato fijo en lugar de texto libre'],['The same test can be repeated tomorrow and compared.','La misma prueba se puede repetir mañana y comparar.']],
  [['A single sign-in attempt','Un solo intento de entrada'],['So as not to lock a real account by insisting.','Para no bloquear una cuenta real por insistir.']],
  [['One adjustment at a time','Un ajuste a la vez'],['If two are changed together, you don’t know which one helped.','Si se cambian dos juntas, no se sabe cuál ayudó.']]]},
 costbot:{d:[
  [['Report the day from two days ago','Reportar el día de hace dos'],['AWS takes 24 to 48 hours to settle the spending. Yesterday’s would come out incomplete.','AWS tarda de 24 a 48 horas en asentar el gasto. El de ayer saldría incompleto.']],
  [['An email and not a dashboard','Un correo y no un tablero'],['The dashboard cost more than the account it watched.','El tablero costaba más que la cuenta que vigilaba.']],
  [['Alert only if it really matters','Avisar solo si de verdad importa'],['It has to rise a lot compared to the average and also be more than one dollar. Otherwise, everything is noise.','Tiene que subir mucho contra el promedio y además pasar de un dólar. Si no, todo es ruido.']]],
 p:[
  [['The AI model was retired','Retiraron el modelo de IA'],['And that day there was no report. Now I know how to change it and test it in minutes.','Y ese día no hubo reporte. Quedó escrito cómo cambiarlo y probarlo en minutos.']],
  [['New accounts didn’t appear','Las cuentas nuevas no aparecían'],['With no spending, they weren’t in the bill. Now the list comes from the organization.','Sin gasto, no salían en la factura. Ahora la lista viene de la organización.']]]},
 soil:{d:[
  [['The database they had, with vectors','La base de datos de siempre, con vectores'],['It was compared with a separate search engine, in cost and performance.','Se comparó con un buscador aparte, en costo y desempeño.']],
  [['Without training a model of their own','Sin entrenar un modelo propio'],['First you have to find out whether good context is enough.','Primero hay que saber si basta con un buen contexto.']]]},
 kids:{d:[
  [['Try before choosing','Probar antes de elegir'],['Open source models and managed services, with the same case.','Modelos de código abierto y servicios administrados, con el mismo caso.']],
  [['Move the platform without touching the medical part','Mover la plataforma sin tocar lo médico'],['That way it isn’t necessary to validate everything again.','Así no hace falta validar todo otra vez.']],
  [['Its own metrics','Métricas propias'],['The ones from the service say whether it is on. Ours say whether it is answering.','Las del servicio dicen si está prendido. Las propias dicen si está contestando.']]]},
 search:{d:[
  [['Two searches instead of one','Dos búsquedas en lugar de una'],['By meaning and by exact word, and then a single list.','Por significado y por palabra exacta, y después una sola lista.']],
  [['Filter before searching','Filtrar antes de buscar'],['By course, so that a similar text from another topic can’t appear.','Por curso, para que no pueda salir un texto parecido de otro tema.']]],
 p:[
  [['The slow part wasn’t where they thought','Lo lento no estaba donde creían'],['Opening a new connection for each question took more time than the search.','Abrir una conexión nueva por pregunta tardaba más que la búsqueda.']]]},
 store:{d:[
  [['A light Kubernetes on a single server','Un Kubernetes ligero en un solo servidor'],['In exchange, there are a few minutes of downtime if it fails. For a new site, it was accepted.','A cambio, hay unos minutos de caída si falla. Para un sitio nuevo, se aceptó.']],
  [['A disposable server','Un servidor desechable'],['Everything important lives outside. If it breaks, it isn’t repaired: another one is created.','Todo lo importante vive afuera. Si se descompone, no se repara: se crea otro.']]],
 p:[
  [['Signing in didn’t work without HTTPS','El inicio de sesión no servía sin HTTPS'],['The session only travels encrypted. It had to wait for the domain and its certificate.','La sesión solo viaja cifrada. Tuvo que esperar al dominio con su certificado.']],
  [['Very heavy photos','Fotos muy pesadas'],['The team changed their format, and they went from about 156 to 14 MB in total.','El equipo les cambió el formato y pasaron de unos 156 a 14 MB en total.']]]},
 closing:{d:[
  [['Change the address before turning off','Cambiar la dirección antes de apagar'],['So that no visitor finds an error.','Para que ninguna visita se encuentre un error.']],
  [['Remove with code, not by hand','Quitar con código, no a mano'],['By hand, something always stays on.','A mano, siempre se queda algo prendido.']]],
 p:[
  [['We turned off a server and another one appeared','Apagamos un servidor y apareció otro'],['The system replaced it, as it was designed to do. The number of servers had to be set to zero.','El sistema lo repuso, como estaba diseñado. Hubo que poner en cero la cantidad de servidores.']],
  [['Everything depends on something','Todo depende de algo'],['The site read data from the database. That forced the order: first the site, then the data and at the end the account.','El sitio leía datos de la base. Eso obligó al orden: primero el sitio, luego los datos y al final la cuenta.']]]},
 callcenter:{d:[
  [['Twice a day, not in real time','Dos veces al día, no en tiempo real'],['It was enough to run the operation, and it costs much less.','Bastaba para llevar la operación, y cuesta mucho menos.']],
  [['Tables that accept changes','Tablas que aceptan cambios'],['A call is corrected or deleted at its source, and here too.','Una llamada se corrige o se borra en su origen, y aquí también.']],
  [['Move forward only if it finished well','Avanzar solo si terminó bien'],['If a batch fails, it is repeated. Nothing is lost.','Si un lote falla, se repite. No se pierde nada.']]],
 p:[
  [['A process said “success” without having written anything','Un proceso decía «éxito» sin haber escrito nada'],['Now it tells apart “I couldn’t read” from “it was empty”.','Ahora distingue «no pude leer» de «venía vacío».']],
  [['Two dashboards were left without data','Dos tableros se quedaron sin datos'],['Because of a security rule that also applied to those who had no label. We went back and changed how the filter is applied.','Por una regla de seguridad que también aplicaba a quien no tenía etiqueta. Se regresó y se cambió la forma de filtrar.']],
  [['Thousands of tiny files','Miles de archivos pequeños'],['Reading them one by one was slow. They were grouped into larger batches.','Leerlos uno por uno era lento. Se agruparon en lotes más grandes.']],
  [['Two definitions of “contacted”','Dos definiciones de «contactado»'],['The business has to define it before the code. It was agreed on and written in a single place.','El negocio lo tiene que definir antes que el código. Se acordó y quedó escrito en un solo lugar.']]]},
 warehouse:{d:[
  [['The rules inside the warehouse','Las reglas, dentro del almacén'],['And not in the report. That way, any tool sees the same number.','Y no en el reporte. Así, cualquier herramienta ve el mismo número.']],
  [['Review before loading','Revisar antes de cargar'],['A bad file doesn’t get in.','Un archivo malo no entra.']],
  [['A few wide tables','Pocas tablas anchas'],['Hundreds of tables are hard to use for someone who only wants to answer a question.','Cientos de tablas son difíciles de usar para quien solo quiere contestar una pregunta.']]]},
 market:{d:[
  [['A database of our own, and not only files','Una base propia, y no solo archivos'],['It gives you history, and with history you can report and forecast.','Da historia, y con historia se puede reportar y pronosticar.']]]},
 solar:{d:[
  [['Four models and not one','Cuatro modelos y no uno'],['Each question of the business has its own answer.','Cada pregunta del negocio tiene su propia respuesta.']],
  [['Uploading a file is the button','Subir un archivo es el botón'],['The team doesn’t have to learn a machine learning console.','El equipo no tiene que aprender una consola de machine learning.']],
  [['A person approves','Una persona aprueba'],['A process that ends well can still give a bad model.','Un proceso que termina bien puede dar un modelo malo.']]],
 p:[
  [['The model approved too much','El modelo aprobaba de más'],['It had learned almost only from good cases. We added about 280 rejected applications and trained it again.','Había aprendido casi solo de casos buenos. Agregamos unas 280 solicitudes rechazadas y se volvió a entrenar.']],
  [['Training failed at 7 minutes','El entrenamiento fallaba a los 7 minutos'],['Time ran out installing libraries. We used an image that already has them.','Se acababa el tiempo instalando librerías. Se usó una imagen que ya las trae.']],
  [['The file arrived and nothing happened','El archivo llegaba y no pasaba nada'],['The storage didn’t have permission to notify the function.','Al almacén le faltaba permiso para avisarle a la función.']]]},
 audio:{d:[
  [['Two copies and not three','Dos copias y no tres'],['With three, the memory ran out.','Con tres se acababa la memoria.']],
  [['To grow, more machines','Para crecer, más máquinas'],['And not more copies in the same one.','Y no más copias en la misma.']],
  [['Long audios, on their own','Los audios largos, solos'],['The memory they use depends on their duration.','La memoria que usan depende de su duración.']]],
 p:[
  [['The problem wasn’t the calculation','El problema no era el cálculo'],['Measuring each stage showed that a good part of the time went into reading and loading, with the card waiting. With two copies of the model, that wait gets used.','Al medir cada etapa se vio que buena parte del tiempo se iba en leer y cargar, con la tarjeta esperando. Con dos copias del modelo, esa espera se aprovecha.']]]},
 collect:{d:[
  [['Four models and not one','Cuatro modelos y no uno'],['One for each stage of the delay.','Uno para cada etapa del atraso.']],
  [['By files, not calculated in advance','Por archivos, no calculado por adelantado'],['The result depends on which institution asks.','El resultado depende de qué entidad pregunta.']],
  [['Return the client’s columns','Regresar las columnas del cliente'],['That way they don’t have to join two files.','Así no tiene que unir dos archivos.']]],
 p:[
  [['The model didn’t speak the same language as the platform','El modelo no hablaba el idioma de la plataforma'],['It had to be rewritten. We compared the two versions before switching.','Hubo que reescribirlo. Comparamos las dos versiones antes de cambiar.']]]},
 cargo:{d:[
  [['Text reader plus AI','Lector de texto más IA'],['The formats change: one reads and the other understands.','Los formatos cambian: uno lee y la otra entiende.']],
  [['Empty rather than guessed','Vacío antes que adivinado'],['At customs, a made-up figure costs more than a missing one.','En la aduana, un dato inventado cuesta más que uno que falta.']],
  [['No new screen','Sin pantalla nueva'],['The team already works with email and Excel.','El equipo ya trabaja con correo y Excel.']]],
 p:[
  [['The volume was misunderstood','El volumen estaba mal entendido'],['When we clarified it, the estimated cost doubled. Now I ask for volumes in writing.','Al aclararlo, el costo estimado se duplicó. Desde entonces pido los volúmenes por escrito.']]]},
 orders:{d:[
  [['Rules and not machine learning','Reglas y no machine learning'],['If it can be explained with a rule, it is safer.','Si se puede explicar con una regla, es más seguro.']],
  [['Read the changes, without touching the systems','Leer los cambios, sin tocar los sistemas'],['So as not to slow down the ones that sell.','Para no frenar a los que venden.']],
  [['Watch the watcher','Vigilar al vigilante'],['The most important alarm is the one that says the copy stopped.','La alarma más importante es la que dice que la copia se detuvo.']]],
 p:[
  [['The first design revolved around the chat','El primer diseño giraba alrededor del chat'],['In the third version I turned it around: first the alert.','En la tercera versión lo volteé: primero el aviso.']]]},
 tickets:{d:[
  [['One agent with four tools','Un agente con cuatro herramientas'],['The flow is short. Several agents would have been harder to audit.','El flujo es corto. Varios agentes habrían sido más difíciles de auditar.']],
  [['Higher demands for companies','Más exigencia con empresas'],['There, a mistake costs more, so it passes to a person sooner.','Ahí un error cuesta más, así que pasa antes a una persona.']],
  [['Modules that can be removed','Partes que se pueden quitar'],['The client adjusts the scope without breaking the base.','El cliente ajusta el alcance sin romper la base.']]]},
 pos:{d:[
  [['A server in each store','Un servidor en cada tienda'],['The accepted risk: if it fails, it affects the whole store. It is offset with a battery and continuous backup.','El riesgo aceptado: si falla, afecta a toda la tienda. Se compensa con batería y respaldo continuo.']],
  [['The store never changes the main catalogs','La tienda nunca cambia los catálogos'],['That way there are no conflicts when syncing.','Así no hay choques al sincronizar.']],
  [['Buy the invoicing and the card terminal','Comprar la facturación y la terminal'],['Not everything is worth building.','No todo conviene construirlo.']]]},
 cyber:{d:[
  [['Specialists instead of one that does everything','Especialistas en lugar de uno que hace todo'],['Each one is tested and improved separately.','Cada uno se prueba y se mejora por separado.']],
  [['Permissions and tone outside the prompt','Permisos y tono, fuera del prompt'],['They change without touching the agent.','Se cambian sin tocar al agente.']]]},
 proposals:{d:[
  [['Office files, and not Google documents','Archivos de Office, y no documentos de Google'],['They give more control over the format, and a proposal has to look right.','Dan más control del formato, y una propuesta tiene que verse bien.']],
  [['Two different reviews','Dos revisiones distintas'],['A program checks sums and structure without getting tired. An agent reads for what doesn’t sound right.','Un programa revisa sumas y estructura sin cansarse. Un agente lee para encontrar lo que no suena bien.']],
  [['Find each section by its name, and not by its position','Buscar cada sección por su nombre, y no por su posición'],['Templates change. If the program looks for “row 12”, it breaks at the first change.','Las plantillas cambian. Si el programa busca «el renglón 12», se rompe con el primer cambio.']],
  [['Choose the model by comparing','Elegir el modelo comparando'],['I tried two before deciding.','Probé dos antes de decidir.']]],
 p:[
  [['The parts stopped matching each other','Las partes dejaron de coincidir entre sí'],['The templates, the prompts and the reviewers had changed separately. An audit put them back in line.','Las plantillas, los prompts y los revisores habían cambiado cada uno por su lado. Una auditoría los volvió a alinear.']],
  [['Figures that didn’t match between two files','Cifras que no coincidían entre dos archivos'],['They used to be found late. Now a program checks each file and an agent compares one with the other before uploading them.','Antes se descubrían tarde. Ahora un programa revisa cada archivo y un agente compara uno con el otro antes de subirlos.']]]},
 assembly:{d:[
  [['A queue at the entrance','Una fila en la entrada'],['On the day of the assembly everything arrives together. The queue keeps each message until it can be answered.','El día de la asamblea todo llega junto. La fila guarda cada mensaje hasta que se puede contestar.']],
  [['Rules first and AI after','Reglas primero e IA después'],['A repeated question doesn’t need a model. The AI only comes in when the question is ambiguous.','Una pregunta repetida no necesita un modelo. La IA entra solo cuando la pregunta es ambigua.']],
  [['Review before sending, and not after','Revisar antes de enviar, y no después'],['Once a message goes out on WhatsApp, it has already been read.','Cuando un mensaje sale por WhatsApp, ya lo leyeron.']]],
 p:[
  [['Everyone writes at once','Que todos escriban a la vez'],['The queue absorbs the peak, so no message is lost even if the answer takes a little longer.','La fila absorbe el pico, así que no se pierde ningún mensaje aunque la respuesta tarde un poco más.']],
  [['An answer that shows private data','Una respuesta que muestre datos privados'],['A separate step checks the privacy and that nothing is missing before it goes out.','Un paso aparte revisa la privacidad y que no falte nada antes de que salga.']]]},
 tenders:{d:[
  [['Read the same document twice','Leer dos veces el mismo documento'],['One tool pulls out the text and the tables. The AI also sees the image of the first pages and checks that they match.','Una herramienta saca el texto y las tablas. La IA ve además la imagen de las primeras páginas y revisa que coincidan.']],
  [['No agents and no document search engine','Sin agentes y sin buscador de documentos'],['The questions are always the same. One well-written request, with its versions saved, is enough and easier to check.','Las preguntas son siempre las mismas. Una petición bien escrita, con sus versiones guardadas, basta y es más fácil de revisar.']],
  [['Lambda, and not containers with Fargate','Lambda, y no contenedores con Fargate'],['Because of the cost. A tool to coordinate steps would come in only if the volume grew.','Por costo. Una herramienta para coordinar pasos entraría solo si creciera el volumen.']],
  [['Don’t touch what already worked','No tocar lo que ya funcionaba'],['The company had its own automation, and the system was designed next to it.','La empresa tenía su propia automatización, y el sistema se diseñó a un lado.']]],
 p:[
  [['Tables inside other tables','Tablas dentro de otras tablas'],['They are easy to misread. That is one of the mistakes the second reading looks for.','Es fácil leerlas mal. Es uno de los errores que busca la segunda lectura.']],
  [['A stage fails and nobody notices','Que una etapa falle y nadie lo note'],['Each stage has a separate queue for what failed, and an alarm.','Cada etapa tiene una fila aparte para lo que falló, y una alarma.']]]},
 stock:{d:[
  [['Two authorities, each over something different','Dos autoridades, cada una de algo distinto'],['The store has the last word on the shelf, and the referee on what is promised online. A separate copy of the stock for WhatsApp was ruled out, because it broke that guarantee.','La tienda tiene la última palabra sobre el anaquel, y el árbitro sobre lo que se promete en línea. Se descartó una copia aparte del inventario para WhatsApp, porque rompía esa garantía.']],
  [['Reserve the whole cart or nothing','Apartar todo el carrito o nada'],['A half-reserved cart leaves boxes stuck. And since WhatsApp can repeat a message, each request carries a key so it isn’t counted twice.','Un carrito a medias deja cajas atoradas. Y como WhatsApp puede repetir un mensaje, cada petición lleva una clave para no contarla dos veces.']],
  [['The reservation carries its expiry time','La reserva lleva su hora de vencimiento'],['The database can also delete expired data by itself, but it may take a long time. That is why the time is checked and not the deletion.','La base también puede borrar sola lo vencido, pero puede tardar mucho. Por eso se revisa la hora y no el borrado.']],
  [['The order, separate from the agent','El pedido, aparte del agente'],['A conversation lasts minutes. An order lasts hours, with retries and changes of store.','Una conversación dura minutos. Un pedido dura horas, con reintentos y cambios de tienda.']]],
 p:[
  [['The first design had forgotten the store','El primer diseño se había olvidado de la tienda'],['A review looking for flaws found that nobody had defined how the store finds out about an order and answers. It was added to the design.','Una revisión que buscaba fallas encontró que nadie había definido cómo se entera la tienda de un pedido y cómo contesta. Se agregó al diseño.']],
  [['The box isn’t on the shelf','Que la caja no esté en el anaquel'],['The physical stock is sometimes wrong. That is why a store’s “no” is part of the normal flow, and the order looks for another one.','El inventario físico a veces falla. Por eso el «no» de una tienda es parte normal del flujo, y el pedido busca otra.']]]},
 channels:{d:[
  [['One module per channel, with common logic','Un módulo por canal, con lógica común'],['Each channel has its own way of talking. What is done with the case is the same for all of them.','Cada canal tiene su forma de hablar. Lo que se hace con el caso es igual para todos.']],
  [['Calls with a menu of keys','Llamadas con un menú de teclas'],['A robot that talks was left out. The menu is simpler, and the recording is saved.','Se dejó fuera un robot que hable. El menú es más sencillo, y la grabación se guarda.']],
  [['A version without the search engine','Una versión sin el buscador'],['To start with less cost.','Para empezar con menos costo.']]],
 p:[
  [['The customer repeats their story','Que el cliente repita su historia'],['All the channels write in the same case, so whoever answers sees what came before.','Todos los canales escriben en el mismo expediente, así que quien contesta ve lo anterior.']],
  [['The cost of searching documents','El costo de buscar en documentos'],['The search engine was planned as a part that can be removed, without losing the channels or the case.','El buscador se planeó como una parte que se puede quitar, sin perder los canales ni el expediente.']]]},
 onetruth:{d:[
  [['A single source for both','Una sola fuente para los dos'],['Correcting the report and the dashboard separately would have left the same problem for later.','Corregir por separado el reporte y el tablero dejaba el mismo problema para después.']],
  [['A single official date','Una sola fecha oficial'],['There were two. With different dates, two correct totals don’t match.','Había dos. Con fechas distintas, dos totales correctos no coinciden.']],
  [['Complete, and not redo','Completar, y no rehacer'],['The platform already existed. What was missing was added.','La plataforma ya existía. Se agregó lo que faltaba.']],
  [['Don’t promise real time','No prometer tiempo real'],['For each table it is decided whether to use a saved copy or query directly.','En cada tabla se decide si conviene una copia guardada o consultar directo.']]],
 p:[
  [['Each customer has different fields','Cada cliente tiene campos distintos'],['If one of them renames a field, the dashboard ends up with gaps. The proposed rules check those joins and warn the team before the customer notices.','Si uno cambia el nombre de un campo, el tablero sale con huecos. Las reglas propuestas revisan esas uniones y avisan al equipo antes de que el cliente lo note.']],
  [['There was no place to test','No había dónde probar'],['There was no development environment. That is why the plan only adds to the platform, without redoing it, and tries each rule first on a small part of the data.','No existía un ambiente de desarrollo. Por eso el plan solo suma a la plataforma, sin rehacerla, y prueba cada regla primero en una parte pequeña de los datos.']]]},
 askdata:{d:[
  [['The separation, in the data','La separación, en los datos'],['Each row says whose it is. That way the limit is the same for the dashboard and for the questions.','Cada fila dice de quién es. Así el límite es el mismo para el tablero y para las preguntas.']],
  [['Teach the vocabulary before asking','Enseñar el vocabulario antes de preguntar'],['The tool receives names, synonyms and context, because customers don’t talk like a database.','La herramienta recibe nombres, sinónimos y contexto, porque los clientes no hablan como una base de datos.']],
  [['First in a test application','Primero en una aplicación de prueba'],['It was planned to try it there before taking it to the company’s application.','Se planeó probarlo ahí antes de llevarlo a la aplicación de la empresa.']]],
 p:[
  [['You couldn’t upload an outside file and ask about it','No se podía subir un archivo de fuera y preguntar sobre él'],['It was a limit of the tool. That is why the questions work on data already prepared, with the vocabulary of the business.','Era un límite de la herramienta. Por eso las preguntas trabajan sobre datos ya preparados, con el vocabulario del negocio.']],
  [['A customer sees another’s data','Que un cliente vea datos de otro'],['Security by row was part of the design from the data itself, and not something added on the screen.','La seguridad por fila fue parte del diseño desde los datos, y no algo agregado en la pantalla.']]]},
 counter:{d:[
  [['A copilot, and not cameras','Un copiloto, y no cámaras'],['Compliance comes out of the same data the copilot produces when it helps to sell.','El cumplimiento sale de los mismos datos que deja el copiloto al ayudar a vender.']],
  [['Recommendations prepared beforehand, and not live','Recomendaciones preparadas desde antes, y no en vivo'],['The goal at the counter was to answer in 1 to 2 seconds. Querying all the history at that moment takes longer.','La meta en el mostrador era contestar en 1 a 2 segundos. Consultar todo el historial en ese momento tarda más.']],
  [['No AI installed in each store','Sin IA instalada en cada tienda'],['It was considered and ruled out. The copilot works only with a connection.','Se consideró y se descartó. El copiloto trabaja solo con conexión.']]],
 p:[
  [['The internet goes down','Que se caiga internet'],['The copilot switches off, but never the sale.','Se apaga el copiloto, pero nunca la venta.']],
  [['It depends on another piece','Depende de otra pieza'],['It needs the company’s own point of sale. That is why the plan places it right after that piece.','Necesita un punto de venta propio de la empresa. Por eso el plan lo pone después de esa pieza.']]]},
 investors:{d:[
  [['From free to expensive','De lo gratis a lo caro'],['The bureau is never consulted for an application that was just sent.','El buró nunca se consulta con una solicitud recién enviada.']],
  [['An AI that sees the page, and not only a text reader','Una IA que ve la página, y no solo un lector de texto'],['Each bank delivers its statements in a different format.','Cada banco entrega sus estados de cuenta con un formato distinto.']],
  [['Don’t measure an investor as a debtor','No medir a un inversionista como deudor'],['They contribute capital, they don’t ask for credit. That is why the classic credit score was ruled out.','Aporta capital, no pide un crédito. Por eso se descartó el puntaje de crédito clásico.']],
  [['An intermediary, and not a direct contract with the bureau','Un intermediario, y no un contrato directo con el buró'],['The company isn’t a financial institution.','La empresa no es una institución financiera.']]],
 p:[
  [['An altered document','Un documento alterado'],['It was proposed to check that the balances add up and to compare them with other sources. Anything doubtful goes to a person.','Se propuso revisar que los saldos cuadren y compararlos con otras fuentes. Lo dudoso pasa a una persona.']],
  [['Where high ends and medium begins','Dónde termina «alta» y empieza «media»'],['Those limits have to be adjusted with real cases. That is why each rating shows its reasons and a person always closes.','Esos límites se tienen que ajustar con casos reales. Por eso cada calificación muestra sus razones y siempre cierra una persona.']]]}
};
g.DATOS.FONDO = F;
})(globalThis);
