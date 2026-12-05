/* Rita Etología — contenidos.
   Para cambiar textos de la guía, el glosario o el currículum basta con editar este archivo. */
(function(){
"use strict";

/* Los tres sentidos de la intro */
const S=[
 {n:'Uno de tres',w:'Olfato',sp:'Canis familiaris',d:['hasta ~300 millones de receptores','humano: unos 6 millones','órgano vomeronasal y feromonas'],q:'Huele el mundo antes de verlo.',m:'smell'},
 {n:'Dos de tres',w:'Oído',sp:'Felis catus, Canis familiaris',d:['gato: hasta ~85 kHz','perro: hasta ~45 kHz','humano: unos 20 kHz'],q:'Oye lo que tú no oyes.',m:'hear'},
 {n:'Tres de tres',w:'Vista',sp:'Felis catus, Canis familiaris',d:['visión dicromática','tapetum lucidum','capta el mínimo movimiento'],q:'Ve en la penumbra.',m:'see'}];

/* ¿Cuándo consultar?  k: motivo, t: titular, why: qué puede haber detrás,
   now: qué hacer mientras tanto, no: qué evitar, link: [url, texto] (opcional) */
const C=[
 {k:'Miedo a los ruidos',t:'Petardos, tormentas, ruidos de la calle',why:'Miedo o fobia a estímulos sonoros, a veces generalizada a lugares o situaciones. Su oído es mucho más sensible que el nuestro, y el miedo tiende a empeorar con cada exposición si no se trata.',now:['Ofrécele un refugio tranquilo y no le obligues a salir.','Consuélale si te busca: acompañarle no refuerza el miedo.','Anticipa las fechas críticas y consulta con tiempo, no la víspera.'],no:'Castigarle, dejarle encerrado solo o exponerle «para que se acostumbre».',link:['https://www.ritaetologia.com/art%C3%ADculos/miedos-y-fobias-a-ruidos','Leer el artículo de Rita']},
 {k:'Agresividad',t:'Hacia personas o hacia otros animales',why:'Es una forma de comunicación, casi siempre ligada a miedo, dolor, protección de recursos o frustración. Hay que identificar el tipo y el contexto, porque el tratamiento depende del diagnóstico.',now:['Evita mientras tanto las situaciones que la desencadenan.','Apunta cuándo ocurre, con quién y qué pasó justo antes.','Si hay riesgo de mordedura, gestiona el entorno con barreras o correa y pide ayuda pronto.'],no:'Castigos físicos o collares de pinchos o eléctricos: aumentan el miedo y el riesgo.'},
 {k:'No sabe quedarse solo',t:'Ladridos, destrozos o pis cuando os vais',why:'Puede deberse a ansiedad por separación, aburrimiento, miedo a ruidos o falta de rutinas. Un vídeo del animal cuando se queda solo ayuda muchísimo al diagnóstico.',now:['Graba los primeros 20 o 30 minutos a solas.','Sal y vuelve sin dramatismo.','Déjale juguetes de búsqueda y mordedores seguros.'],no:'Reñirle al volver: no relaciona la regañina con lo que hizo horas antes.'},
 {k:'El gato orina fuera',t:'Pis o heces fuera del arenero',why:'Primero hay que descartar causas médicas: urinarias, digestivas o dolor articular. Después se revisa el arenero (tipo, número, limpieza, ubicación), el estrés, los conflictos entre gatos y los cambios en casa.',now:['Revisión veterinaria si es la primera vez o ha cambiado algo.','Como orientación, un arenero por gato y uno más, en lugares tranquilos.','Limpia con productos enzimáticos, no con amoniaco.'],no:'Castigarle o frotarle el hocico: aumenta el estrés y el problema.'},
 {k:'Arañazos y gatos que chocan',t:'Muebles destrozados, gatos que no se llevan bien',why:'Rascar es una conducta normal: marca el territorio con señales visuales y olfativas y cuida las uñas. Los conflictos entre gatos suelen tener que ver con los recursos, presentaciones precipitadas o poco espacio en altura.',now:['Pon rascadores verticales y horizontales donde ya quiere rascar.','Separa comida, agua, areneros y zonas de descanso.','Haz las presentaciones nuevas despacio y por fases.'],no:'La desungulación o el castigo: no resuelven la causa.',link:['https://ritaetologia.wordpress.com/','Leerlo en el blog']},
 {k:'Conductas repetitivas',t:'Perseguirse la cola, lamerse sin parar, cazar sombras',why:'Pueden ser conductas compulsivas, pero también tener un origen médico, dermatológico, neurológico o de dolor. Necesitan diagnóstico veterinario, y cuanto antes, mejor pronóstico.',now:['Graba los episodios y anota su frecuencia y contexto.','Revisa la piel y consulta con tu veterinario.','Aumenta la actividad física y mental adecuada.'],no:'Reírle la gracia o animarle para grabarlo: la refuerza.'},
 {k:'Un cachorro en casa',t:'Mordisqueos, socialización, pis en casa',why:'Muchas «travesuras» son conductas normales del desarrollo. El periodo sensible de socialización es una ventana clave para prevenir miedos: lo que vive ahora marca su vida adulta.',now:['Exposición positiva y gradual a personas, perros, sonidos y lugares.','Redirige los mordiscos hacia juguetes adecuados.','Valora unas clases de cachorros bien planteadas.'],no:'Aislarle hasta terminar las vacunas sin alternativa: pregunta cómo socializarle con seguridad.'},
 {k:'Llega alguien nuevo',t:'Un bebé, otro animal, una mudanza',why:'Los cambios en el entorno social o físico son una causa frecuente de estrés y de problemas de conducta. Prepararlos con antelación previene la mayoría.',now:['Introduce los cambios de rutina poco a poco, antes de la llegada.','Mantén para tu animal espacios propios y seguros.','Presentaciones supervisadas y positivas.'],no:'Esperar a que «se adapte solo» si ves señales de estrés.'}];

/* Métodos y técnicas: [nombre, resumen, explicación, para quién, formación de Rita] */
const G=[
 ['Refuerzo positivo','La base de todo lo demás','Aprender por consecuencias: si a una conducta le sigue algo que el animal valora, tenderá a repetirse. Junto al condicionamiento clásico, que crea asociaciones emocionales, es el fundamento científico de la educación y la modificación de conducta modernas.','Todos: cachorros, adultos, perros y gatos, animales con miedo.','Toda su formación, desde el máster en Etología Aplicada de la UAB hasta la formación continuada con educadoras en positivo como Emily Larlham.'],
 ['Clicker','Marcar el instante exacto','El clic es un marcador: un sonido que el animal asocia a un premio y que señala con precisión el momento en que hace lo correcto. Permite enseñar con claridad, sin fuerza, y construir conductas paso a paso.','Educación, trucos y manejo veterinario cooperativo, en perros y gatos.','Seminarios con referentes del método y la certificación CAP.'],
 ['CAP, Competency Assessment Programme','Evaluar la técnica de quien entrena','Programa por niveles creado por la británica Kay Laurence para evaluar la técnica del entrenador con clicker: el momento del clic, los criterios, dónde se entrega el premio y la lectura del animal.','Es una garantía para la familia: quien te enseña domina la técnica.','CAP 1 en 2011, con Cursoclicker en Pontevedra, y CAP 2 en 2017, con Many Dogs, online.'],
 ['BAT, Behavior Adjustment Training','Para perros reactivos y con miedo','Método de Grisha Stewart. El perro explora a una distancia a la que se siente seguro, con correa larga y libertad de movimiento, y aprende a gestionar por sí mismo el encuentro con lo que le asusta o le frustra. Le da control y capacidad de elegir.','Perros que reaccionan con correa, con miedo a personas o a otros perros, o con frustración.','Curso de instructora BAT con Grisha Stewart, Madrid, 2014.'],
 ['Click to Calm','Clicker para recuperar la calma','Enfoque de Emma Parsons que usa el clicker para reforzar la calma y las conductas alternativas en perros con reactividad o agresividad, y cambiar así también su respuesta emocional.','Perros que ladran o se lanzan ante lo que les altera.','Seminario con Emma Parsons, Barcelona, 2008.'],
 ['Do As I Do','Aprender imitando','Método de la investigadora Claudia Fugazza: el perro aprende observando a su tutor y reproduce la acción cuando se le pide. Aprovecha la capacidad de imitación de los perros, estudiada científicamente.','Enriquecimiento cognitivo, nuevas habilidades y vínculo.','Curso básico y avanzado con Claudia Fugazza, Barcelona, 2013.'],
 ['Desensibilización y contracondicionamiento','El núcleo del tratamiento de los miedos','Exposición muy gradual a lo que le asusta, siempre por debajo del umbral de miedo, asociándolo a algo agradable para cambiar la emoción. Es la técnica de referencia en miedos y fobias.','Ruidos, manipulación, visitas al veterinario, otros perros.','Formación en modificación de conducta con Monique de Roeck y Carlos A. López, y en la SPCA de San Francisco.'],
 ['Intervenciones asistidas con animales','Animales que ayudan a personas','Programas en los que perros u otros animales participan en objetivos terapéuticos o educativos. Exigen seleccionar bien al animal y proteger su bienestar.','Centros educativos y sociosanitarios, asociaciones.','Guía canina en terapias asistidas de 2008 a 2010, miembro fundador de AEPA Catalunya y formación con Entrecanes y con la Asociación ANDREA.']];

/* Trayectoria. TY: tipos [nombre, color]. E: [año, tipo, título, detalle] */
const TY={aca:['Académica','#ece4d6'],pon:['Ponente y docente','#d9a25f'],est:['Estancias','#b5be68'],exp:['Experiencia','#e09a84'],for:['Formación continuada','#8fa8c8'],vol:['Prácticas y voluntariado','#958c80']};
const E=[
[2002,'vol','Rehabilitación de aves del Prestige','Centro de Recuperación de Fauna de Oleiros, 30 horas'],
[2002,'for','Recuperación y primeros auxilios en fauna salvaje','CEDENAT, ADEGA y CAF, Lugo, 30 horas'],
[2003,'vol','Voluntaria en la Protectora de Animales y Plantas de Lugo','De 2003 a 2006'],
[2004,'for','Cuidados básicos del caballo','Hospital Veterinario Rof Codina, Lugo, 20 horas'],
[2004,'vol','Prácticas en el Hospital Veterinario Abros, Ourense','Veranos de 2004 y 2005, 258 horas'],
[2005,'vol','Alumna interna de Medicina Interna','Hospital Veterinario Rof Codina, Lugo, 2005 y 2006'],
[2006,'aca','Licenciatura en Veterinaria','Facultad de Veterinaria de Lugo, Universidad de Santiago de Compostela'],
[2006,'vol','Prácticas con el etólogo Javier Astorga','Clínica Veterinaria Santa Cruz, Oleiros, 120 horas'],
[2006,'for','Adiestradora profesional y técnica en modificación de conductas','Con Carlos A. López, 90 horas'],
[2006,'for','Seminario de terapia asistida por perros','Con Carlos A. López'],
[2007,'aca','Máster en Etología Aplicada','Facultad de Veterinaria, Universidad Autónoma de Barcelona'],
[2007,'exp','Veterinaria clínica en sustitución','Consultorio Fiel Amigo y Clínica Veterinaria Abrera'],
[2007,'exp','Veterinaria etóloga y educadora canina en Bon Gos','Girona, de noviembre de 2007 a febrero de 2010'],
[2007,'for','Introducción a la etopsicología del gato doméstico','Con Carlos A. López'],
[2007,'for','Curso OCI','Con Fernando Silva, Bon Gos, Pals, 30 horas'],
[2008,'exp','Secretaria y miembro fundador de AEPA Catalunya','Asociación Española de Perros de Asistencia, de 2008 a 2010'],
[2008,'exp','Guía canina en terapias asistidas con perros','Activitats Canines y AEPA Catalunya, de 2008 a 2010'],
[2008,'pon','Curso práctico de modificación de conducta','Bon Gos, Pals'],
[2008,'for','Congreso internacional de etología clínica veterinaria','Asociación Europea de Etología Clínica Veterinaria y Colegio Europeo de Medicina del Comportamiento, UAB'],
[2008,'for','Seminario Click to Calm','Con Emma Parsons, Barcelona'],
[2008,'for','Seminario de comportamiento canino','Con Roger Abrantes, Barcelona'],
[2008,'for','Curso de educadora canina','Con Jaime Vidal, Blue Nit Dogs, 40 horas'],
[2009,'for','Agresividad y ansiedad en el perro','Con X. Manteca y M. Heiblum, Barcelona'],
[2009,'for','Etología de primates, niveles I y II','Con Miquel Llorente, Fundación MONA, Girona'],
[2009,'for','Adiestradora profesional avanzada y modificación de conducta','Con Carlos A. López, EDUCAN, 90 horas'],
[2009,'for','I Seminario de educación canina de la AEEC','Con Emily Larlham, Barcelona'],
[2009,'for','Bienestar animal y monografía de neurología','Colegio de Veterinarios de Barcelona'],
[2009,'for','Habilidades caninas','Con Pere Saavedra, Bon Gos'],
[2009,'for','Congreso de Especialidades de AVEPA','Madrid'],
[2010,'est','Formación en Etología Veterinaria y en la Universidad Complutense','Clínica de Pablo Hernández y Clínica del Comportamiento de la Facultad de Veterinaria, Madrid, de febrero a octubre'],
[2010,'pon','Congreso Nacional SIECBA de etología veterinaria','Hospital Veterinario Rof Codina, Lugo'],
[2010,'for','Congreso del décimo aniversario de KNS','Con Ádám Miklósi'],
[2010,'for','Formación de formadores en bienestar animal','Colegio de Veterinarios de Barcelona, 20 horas'],
[2010,'for','Terapia asistida con asnos','Asociación ANDREA, Allariz'],
[2010,'for','IX Congreso de Especialidades de AVEPA y Congreso Propet','Madrid'],
[2011,'exp','Funda Rita Etología','Etología clínica, modificación de conducta y educación canina en Galicia'],
[2011,'pon','Ciclo formativo en terapia asistida: etología y bienestar','Asociación ANDREA, Allariz'],
[2011,'for','CAP 1, Competency Assessment Programme','Cursoclicker, Pontevedra'],
[2011,'for','Cómo dar clases para perros reactivos','Con Virginia Gallego'],
[2011,'for','X Congreso de Especialidades de AVEPA','Valencia'],
[2012,'pon','Curso «Etología en la práctica veterinaria»','Para veterinarios generalistas, cuatro ediciones'],
[2012,'for','Seminario de modificación de conducta','Con Monique de Roeck, La Gebrada, Barcelona'],
[2012,'for','XI Congreso de AVEPA y XXIX Congreso de AMVAC','Córdoba y Madrid'],
[2013,'est','San Francisco SPCA','Adiestramiento, manejo y socialización, de mayo a julio'],
[2013,'est','Consultas de comportamiento en el hospital de la SPCA','Con la Dra. Berger, diplomada por el ACVB, junio y julio'],
[2013,'for','Do As I Do, básico y avanzado','Con Claudia Fugazza, Barcelona'],
[2014,'for','Instructora de BAT, Behavior Adjustment Training','Con Grisha Stewart, Madrid'],
[2014,'for','Intervenciones asistidas con perros en el ámbito socioeducativo','Entrecanes, Oviedo'],
[2014,'for','XIII Congreso de Especialidades de AVEPA','Bilbao'],
[2015,'for','XIV Congreso de Especialidades de AVEPA','Toledo'],
[2016,'pon','I Congreso de Etología Clínica GUECA','Facultad de Veterinaria de Lugo'],
[2016,'for','XV Congreso de Especialidades de AVEPA','Zaragoza'],
[2017,'pon','II Congreso de Etología Clínica GUECA','Lugo'],
[2017,'for','CAP 2, Competency Assessment Programme','Many Dogs, online'],
[2017,'for','XVI Congreso de Especialidades de AVEPA','Bilbao'],
[2018,'pon','Primer Curso de Educación Canina y Adiestramiento Básico','Homologado por la Xunta de Galicia, Hospital Veterinario Rof Codina, Lugo'],
[2018,'for','XVII Congreso de Especialidades de AVEPA','Madrid'],
[2019,'pon','IV Congreso de Etología Clínica GUECA','Lugo'],
[2020,'for','XXXVII Congreso de AMVAC: sistema endocrino y etología','Madrid'],
[2021,'pon','Jornadas GRETCA de AVEPA','Monográfico de modificación de conducta, online'],
[2022,'pon','VI Congreso de Etología Clínica GUECA','Lugo'],
[2023,'pon','VII Congreso de Etología Clínica GUECA','Facultad de Veterinaria de Lugo']];

window.RITA_DATA={senses:S,concerns:C,glossary:G,types:TY,events:E};
})();
