# 13. Datos reales para practicar

Investigación para Alejandría, 22 de diciembre de 2026 (hora de Lima). Los números marcados como comprobados salen de `13-datos/comprobacion.py`, que se corrió entero; sus resultados están en `13-datos/resultados.txt`.

## 1. Lo que cambiaría en la propuesta

**1. Darle a La Ciudad una hermana real: las 364 mesas de Jesús María.** Esfuerzo bajo.
- *Cambio:* en el capítulo 1, después de La Ciudad, una escena con las 364 mesas del distrito en la segunda vuelta de 2021. Se sacan 30 al azar y se estima la participación promedio.
- *Por qué:* es una población completa, así que el valor real se conoce, igual que en La Ciudad. Es el distrito y la elección de su tesis. Y cabe en 25 KB.

**2. Abrir el capítulo 2 con un conteo rápido de verdad.** Esfuerzo medio.
- *Cambio:* una dinámica nueva, «Conteo rápido»: 900 mesas del país, elegidas al azar, repartidas por departamento o tomando locales enteros. El margen real fue de 0.25 puntos entre ambos partidos.
- *Por qué:* con las mismas 900 mesas, el error estándar pasa de 0.40 puntos con estratos a 2.57 con locales enteros. Es el efecto de diseño, visto con un resultado que él recuerda.

**3. Usar la ENDES como puente entre los capítulos 2 y 13.** Esfuerzo medio.
- *Cambio:* un solo recorte, internet en el hogar, que se usa dos veces. En el 2, para ver qué hacen los pesos y los conglomerados. En el 13, para calcular el mismo error por linealización, bootstrap y jackknife.
- *Por qué:* sin pesos da 18.3 % y con pesos 28.3 %. El error estándar correcto es casi tres veces el ingenuo. Además, la ficha de la ENDES 2022 dice que su muestra se sortea con el método del cubo, el mismo que él usó sin conocer la teoría.

**4. Hacer los capítulos 4, 9 y 10 con programas latinoamericanos.** Esfuerzo medio.
- *Cambio:* PROGRESA (México) para el sorteo y las diferencias en diferencias; Ser Pilo Paga (Colombia) para la discontinuidad; la mita minera (Perú) como lectura con datos. NSW, el ejemplo clásico de Estados Unidos, queda solo para mostrar el sesgo de selección.
- *Por qué:* las preguntas se parecen a las que él evaluaría. La mita junta historia económica, Perú y evaluación, tres cosas que le atraen.

**5. Una franja «Dato real» con la misma forma en todos los capítulos.** Esfuerzo bajo.
- *Cambio:* cada franja lleva la pregunta, el recorte, la fuente, el año, el diseño (pesos, estratos, conglomerados) y un botón «Ver en R» con el código para la base completa.
- *Por qué:* la app trabaja con un recorte pequeño y él repite el análisis completo en su terreno, que es R.

**6. No meter microdatos completos en la app.** Esfuerzo bajo.
- *Cambio:* solo recortes, cada uno con una nota de procedencia y licencia. Latinobarómetro y LAPOP se descargan aparte y no viajan en el repositorio.
- *Por qué:* ambos restringen compartir sus archivos (ver 2.3), y un repositorio privado puede dejar de serlo.

## 2. Hallazgos con su evidencia

### 2.1 Qué base usar en cada capítulo

| Capítulo | Base | Pregunta | Recorte para la app |
|---|---|---|---|
| 1. La media de la muestra | ONPE 2021, Jesús María | ¿Cuánto varía la participación promedio si solo miras 30 mesas? | 364 filas, 25 KB. Hecho |
| 2. Estratos y conglomerados | ONPE 2021, todo el país; ENDES 2017 | ¿Quién ganó, si cuentas 900 mesas? ¿Cuántos hogares tienen internet? | 86,253 filas, 0.5 MB comprimido; 3,174 conglomerados, 0.1 MB. Hechos |
| 3. Distribuciones, pruebas y poder | ONPE 2021 por departamento | De cada 100 votos en Puno, ¿cuántos fueron para Castillo? ¿Y al revés? | 30 filas (25 regiones y 5 continentes), 1 KB. Hecho |
| 4. Contrafactual y experimentos | PROGRESA 1998 | ¿El programa subió la matrícula? | Tabla de 4 celdas. El recorte por aldea espera una fuente con licencia clara |
| 5. Matrices como transformaciones | Ninguna | La figura enseña mejor que un dato forzado | Ninguno |
| 6. Sistemas, inversa y proyección | ONPE, las dos vueltas | ¿Se pueden predecir los votos de la segunda vuelta con los de la primera? | Matriz de 20 × 20 y vector de 20: basta para resolver las ecuaciones normales |
| 7. Derivadas y optimización | ONPE por departamento | ¿Cómo repartir 900 mesas para equivocarse lo menos posible? | Tamaño y varianza por departamento |
| 8. Regresión | ONPE por mesa | ¿Más participación significa menos votos para Perú Libre, o es que Lima vota más? | El mismo archivo del capítulo 2 |
| 9. Diferencias en diferencias | PROGRESA 1997 y 1998 | ¿Cuánto cambió cada grupo? | Tabla de 4 celdas |
| 10. Cuando no hubo sorteo | Ser Pilo Paga; NSW con CPS; mita | ¿Qué hace la beca con quienes quedaron apenas a cada lado del corte? | 42 tramos, 1 KB. Hecho |
| 11. Integrales y densidades | ENAHO, gasto por persona | ¿Qué parte de los hogares está bajo la línea de pobreza? | Unos 100 tramos de histograma ponderado. Por bajar |
| 12. Varias variables y Taylor | ONPE por departamento | El reparto del 7, ahora con un costo por mesa distinto en cada región | El del 7 más un costo inventado y rotulado como tal |
| 13. Varianza en muestras complejas | ENDES 2017; ERCE 2019 | ¿Tres métodos dan el mismo error? | El archivo de conglomerados del capítulo 2 |
| 14. Valores propios y SVD | ENDES 2017, 16 bienes del hogar | ¿Se puede resumir la riqueza de un hogar en un número? | Matriz de correlaciones de 16 × 16 |
| 15. Inferencia formal | ONPE, Jesús María | Si cada elector decidiera por su cuenta, la participación variaría unos 2.5 puntos entre mesas. Varía 10.3. ¿Qué le falta al modelo binomial? | El archivo del capítulo 1 |

Con cuatro fuentes (ONPE, ENDES, PROGRESA y Ser Pilo Paga) quedan cubiertos trece de los quince capítulos. Repetir la base ayuda: no hay que aprender un cuestionario nuevo en cada tema.

### 2.2 Bases del Perú

| Base | Qué trae | Pesos, estratos y conglomerados | Acceso y condiciones |
|---|---|---|---|
| ONPE 2021 por mesa | 86,488 mesas: electores, votos por partido, blancos, nulos, local | Es población completa. Mesa dentro de local, dentro de distrito | ODC-BY, que pide citar. [Primera vuelta](https://www.datosabiertos.gob.pe/dataset/resultados-por-mesa-de-las-elecciones-presidenciales-2021-primera-vuelta-oficina-nacional-de), [segunda vuelta](https://www.datosabiertos.gob.pe/dataset/resultados-por-mesa-de-las-elecciones-presidenciales-2021-segunda-vuelta-oficina-nacional-de) |
| ENAHO 2024 | 36,594 viviendas en 5,359 conglomerados; ingreso, gasto, empleo, gobernabilidad | Sí. `conglome`, `estrato` y `factor07` en cada módulo | [Ficha técnica 2024](https://proyectos.inei.gob.pe/iinei/srienaho/Descarga/DocumentosMetodologicos/2024-63/01_Ficha_Tecnica.pdf), [diccionario 2022](https://www.inei.gob.pe/media/DATOS_ABIERTOS/ENAHO/DICCIONARIO/2022/Diccionario.pdf) |
| ENDES 2022 | 36,650 viviendas en 3,245 conglomerados; salud, anemia, violencia, vivienda | Sí. `HV001`, `HV022` y `HV005` (dividir entre un millón) | [Ficha técnica 2022](https://proyectos.inei.gob.pe/endes/2022/DOCUMENTOS/FICHA_TECNICA_ENDES_2022.pdf) |
| ENARES 2019 | Violencia y relaciones sociales | No lo dice su página | ODC-BY, con ZIP directo. [Página](https://www.datosabiertos.gob.pe/dataset/encuesta-nacional-sobre-relaciones-sociales-enares-2019-instituto-nacional-de-estad%C3%ADstica-e) |
| Censo Educativo 2025 (MINEDU) | Padrón de servicios educativos: ubicación, gestión, alumnos, docentes, secciones y coordenadas | Es un marco muestral completo | DBF. [Diccionario](https://escale.minedu.gob.pe/documents/inicio/Bases%20de%20datos/A.%20Censo%20Educativo/2025/00_Diccionario%20marco%20censal%202025.pdf) |
| ENLA 2024 (MINEDU) | Logros de aprendizaje | El reporte técnico anuncia diseño y pesos; no encontré descarga pública | [Reporte técnico](https://repositorio.minedu.gob.pe/handle/20.500.12799/11465) |

Cuatro detalles que ahorran errores:

- **Portal del INEI:** según el paquete [inei-microdatos](https://pypi.org/project/inei-microdatos/), aloja 67 encuestas y más de 5,900 módulos de 1994 a 2025, con enlaces directos a cada ZIP. La página de [bases de datos](https://www.inei.gob.pe/bases-de-datos/) del INEI no menciona registro ni condiciones.
- **Licencia del INEI:** la leí en ENARES (ODC-BY). Que valga igual para ENAHO y ENDES es una inferencia mía.
- **Estratos de la ENDES:** cambian con los años. En la base de 2017, `HV022` tiene solo 3 valores; el [diccionario de 2021](https://www.inei.gob.pe/media/DATOS_ABIERTOS/ENDES/DICCIONARIO/2021/DiccionarioHogar.pdf) indica un rango de 1 a 250. Hay que mirarlo en cada edición antes de declarar el diseño.
- **Código de distrito:** el de la ONPE es el de RENIEC y no el del INEI, según el [repositorio de Castagnetto](https://github.com/jmcastagnetto/2021-elecciones-generales-peru-datos-de-onpe). Si se cruza con ENAHO sin convertirlo, los distritos salen cambiados.

El padrón del Censo Educativo merece una idea aparte: tiene alumnos y secciones por escuela, justo lo que hace falta para armar una muestra bietápica de aulas o una equilibrada con el método del cubo. Es el caso de su trabajo.

### 2.3 Bases de América Latina y de opinión

| Base | Diseño publicado | Condiciones | Para qué |
|---|---|---|---|
| LAPOP Perú 2016/17 | 2,647 personas, 171 unidades primarias. `upm`, `estratopri`, `wt`. [Ficha](https://vanderbilt.edu/lapop/Peru_AmericasBarometer_Tech_Info_2016_17_W_rev_021219.pdf) | Gratis. No permite compartir los archivos: [acceso a datos](https://www.vanderbilt.edu/lapop/raw-data.php) | Practicar en R con temas políticos |
| Latinobarómetro | La página leída no describe el diseño | Uso no comercial y [redistribución prohibida](https://latinobarometro.org/study-level) | Comparar países, fuera de la app |
| CASEN 2024 (Chile) | 78,654 hogares; 12,761 unidades primarias; `expr`, `varunit`, `varstrat`. [Diseño](https://observatorio.ministeriodesarrollosocial.gob.cl/storage/docs/casen/2024/Diseno_Muestral_Casen_2024.pdf), [nota de uso](https://observatorio.ministeriodesarrollosocial.gob.cl/storage/docs/casen/2024/Nota_uso_bases_de_datos_Casen_2024.pdf) | Pública, en Stata, SPSS y R | Comparar: su efecto de diseño nacional publicado es 6.8 |
| ENIGH (México) | 105,718 viviendas seleccionadas, 1,175 estratos. `upm`, `factor`. [Catálogo](https://www.inegi.org.mx/rnm/index.php/catalog/1116) | Libre uso si se cita al INEGI; no se puede vender el acceso | Gasto e ingreso |
| ERCE 2019 (UNESCO) | 16 países, Perú incluido; 100 pesos replicados BRR con Fay 0.5 y 5 valores plausibles. [Manual](https://dgecold.mep.go.cr/sites/all/files/dgec_mep_go_cr/documentos/manual_de_uso_de_las_bases_de_datos.pdf) | El tramo leído no las indica | Réplicas, capítulo 13, con aulas completas |
| PISA 2022 | Escuelas y luego estudiantes; réplicas por el método de Fay y 10 valores plausibles. [NCES](https://nces.ed.gov/surveys/pisa/pisa2022/technical-notes/index.asp) | No pude leerlas | Alternativa a ERCE |
| EPH (Argentina) | Tablas de errores de muestreo ya calculadas; réplicas en otras encuestas del INDEC. [Bases](https://www.indec.gob.ar/Institucional/Indec/BasesDeDatos) | Citar al INDEC | Ver otra forma de publicar errores |

**Un aviso que sale de aquí y toca su libro de R:** el archivo `latb2023.csv` que usa el libro son microdatos de Latinobarómetro. Como prohíben redistribuirlos, no conviene subirlo a su repositorio público. Basta explicar en el libro cómo descargarlo.

### 2.4 Datos de réplica de evaluaciones de impacto

| Estudio | Diseño | Dónde están los datos | Estado |
|---|---|---|---|
| PROGRESA, México | Sorteo por aldeas: 320 con programa y 185 de comparación, según [J-PAL](https://www.povertyactionlab.org/fr/print/pdf/node/1675?lang=en) | [Muestra de un curso](https://github.com/vaibhavwalvekar/Econometric-Analysis-Progresa-Mexico): 77,250 filas niño por año | Bajada y comprobada. Las aldeas coinciden: 320 y 185. El repositorio no tiene licencia |
| Ser Pilo Paga, Colombia | Discontinuidad en el puntaje SISBEN; 23,132 estudiantes sobre el corte de mérito, según [Cattaneo, Idrobo y Titiunik](https://arxiv.org/pdf/2301.08958) | [Archivos de réplica](https://github.com/rdpackages-replication/CIT_2024_CUP) | Bajada y comprobada. El repositorio no trae archivo de licencia |
| NSW, Estados Unidos | Sorteo, más un grupo de comparación armado con la encuesta CPS | [causaldata](https://github.com/NickCH-K/causaldata) | Bajada y comprobada |
| Mita minera, Perú (Dell, 2010) | Discontinuidad geográfica | [Sociedad Econométrica](https://econometricsociety.org/publications/econometrica/2010/11/01/persistent-effects-perus-mining): ZIP con datos y programas | El ZIP no bajó desde aquí. La [descripción de datos](https://www.econometricsociety.org/publications/econometrica/2010/11/01/persistent-effects-perus-mining/supp/8121_data%20description_0.pdf) usa ENAHO 2001 y un censo de talla escolar |
| Una laptop por niño, Perú | Sorteo en 318 escuelas rurales; las computadoras por alumno pasaron de 0.12 a 1.18 y no hubo efecto en matemática ni lenguaje | [openICPSR 113657](https://openicpsr.org/openicpsr/project/113657/version/V1/view) | Descrita. No quedó claro si pide cuenta |
| Capacitación a clientas de FINCA, Perú | 239 bancos comunales y 4,591 clientas en Ica y Ayacucho | Harvard Dataverse, DOI 10.7910/DVN/27985, según [J-PAL](https://www.povertyactionlab.org/evaluation/business-education-microcredit-clients-peru?lang=en) | Descrita. El Dataverse no abrió desde aquí |
| HISP (Banco Mundial) | Caso del libro de Gertler, que ya está en el plan | [Guía del archivo](https://lists.uniroma2.it/index.html/arc/mesci_xviii_students/2020-03/msg00008/HISP_Read_Me_2016.09.09.pdf) | Los datos son ficticios, inspirados en casos reales. Si se usan, hay que decirlo |
| Orígenes coloniales (Acemoglu, Johnson y Robinson) | Variable instrumental | [Archivo del autor](https://economics.mit.edu/people/faculty/daron-acemoglu/data-archive) | Descrita. La página no indica licencia |

### 2.5 Qué tan confiables son los números de este informe

- **ONPE:** el archivo suma 8,835,653 y 8,791,696 votos. La [proclamación del JNE](https://www.congreso.gob.pe/Docs/biblioteca/files/pdf-presidentes/res_0750-2021-jne.pdf) da 8,836,380 y 8,792,117. Faltan 1,148 votos de 17.6 millones, porque la copia es anterior al cierre. Los electores hábiles coinciden exactos: 25,287,954.
- **ENDES 2017:** calculé la anemia en mujeres de 15 a 49 años y sale 21.04 %. El [INEI publicó 21.0 %](https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1525/pdf/cap010.pdf).
- **Impacto:** el efecto de PROGRESA, el de Ser Pilo Paga y los de NSW son cálculos míos. No encontré en lo que leí la cifra publicada para la misma muestra, así que no están contrastados.
- **Copias de terceros:** las actas y la ENDES vienen de repositorios públicos de investigadores peruanos, porque desde aquí no se pudo bajar del portal oficial. Para la app conviene repetir la descarga desde la ONPE y el INEI.

## 3. Ejemplos listos para usar

Todos están comprobados con código. La redacción va lista para la ficha.

### Ejercicio 1. Treinta mesas de Jesús María (capítulo 1)

**Dato real.** ONPE, segunda vuelta de 2021, 364 mesas de Jesús María. Es la población completa.

> En Jesús María hubo 364 mesas. En promedio votó el 73.9 % de los electores de cada mesa, con una desviación estándar de 10.3 puntos. Si sorteas 30 mesas, ¿cuánto suele alejarse tu promedio del verdadero?

- **Respuesta:** 1.79 puntos. √(1 − 30/364) × 10.26 ÷ √30.
- **Si responde 1.87:** olvidó la corrección por población finita. Con 30 mesas casi no se nota. Con 120, sin corregir da 0.94 y lo correcto es 0.77.
- **Si responde 10.3:** esa es la diferencia entre mesas, no entre promedios.
- **Comprobación:** en 20,000 muestras simuladas, los promedios se alejaron 1.81 puntos con 30 mesas y 0.76 con 120.
- **Pantalla:** 364 rectángulos blancos agrupados en 23 locales; los elegidos en tinta, el promedio de la muestra en azul y el real en rojo. Es el código de color que ya tiene la maqueta.

### Ejercicio 2. El conteo rápido (capítulo 2)

**Dato real.** ONPE, segunda vuelta de 2021, 86,253 mesas con votos válidos, en Perú y el extranjero.

> El resultado fue 50.13 % contra 49.87 %. Puedes contar unas 900 mesas. ¿Cómo las eliges?

| Manera de elegir | Error estándar | Señala al ganador correcto (aproximación normal) |
|---|---|---|
| 900 mesas al azar | 0.72 puntos | 57 de cada 100 veces |
| 900 repartidas por departamento | 0.40 | 62 |
| 900 repartidas con Neyman | 0.39 | 62 |
| 124 locales enteros, unas 900 mesas | 2.57 | 52 |

- **Lo que se aprende:** las mesas de un mismo local se parecen muchísimo (correlación intraclase de 0.96). La segunda mesa del local casi no agrega información: 900 mesas tomadas así informan como unas 70 elegidas al azar.
- **Segunda pregunta:** ¿cuántas mesas harían falta para que el intervalo del 95 % deje fuera el empate? Unas 25,400 con estratos y 49,600 al azar. Con ese margen, ningún conteo rápido razonable podía nombrar ganador.
- **Dato que sorprende:** 900 mesas reúnen 184,000 votos. Si fueran votantes sueltos, el error sería 0.12 puntos. Es 0.72, un efecto de diseño de 38.
- **Contraste:** el [conteo de Ipsos](https://www.ipsos.com/sites/default/files/ct/news/documents/2021-06/Comparativo%20CR%2BONPE%20100%25_V3.pdf) dio 50.2 contra 49.8. Con un margen tan estrecho, acertar no es lo mismo que poder asegurarlo.
- **Interacción:** tres botones (al azar, por departamento, por locales) y uno para soltar 200 conteos. La montaña azul se angosta o se ensancha frente a la línea roja. Es el laboratorio de la maqueta con datos de verdad.

### Ejercicio 3. La misma pregunta al revés (capítulo 3)

**Dato real.** ONPE, segunda vuelta de 2021, votos válidos por departamento.

> En Puno, 89.3 % de los votos válidos fueron para Castillo. ¿Qué parte de los votos de Castillo salió de Puno?

- **Respuesta:** 7.3 %. Puno tiene 4.1 % de los votos válidos, y 0.893 × 0.041 ÷ 0.501 = 0.073.
- **El contraste:** en Lima Castillo sacó solo 35.4 %, pero de ahí salió el 24.8 % de sus votos. Un porcentaje alto en un sitio pequeño aporta menos que uno bajo en un sitio enorme.
- **Figura:** un rectángulo por departamento, con ancho según sus votos y alto según el porcentaje. El área es lo que aporta.

### Ejercicio 4. Internet en casa (capítulos 2 y 13)

**Dato real.** INEI, ENDES 2017, 34,099 hogares con peso mayor que cero.

> 18.3 % de los hogares entrevistados tiene internet. El INEI diría 28.3 %. ¿Quién se equivoca?

- **Respuesta:** nadie calculó mal, pero solo la segunda cifra habla del Perú. La ENDES entrevista más hogares rurales de los que les tocarían, y ahí solo 1.5 % tiene internet, frente a 36.4 % en zona urbana. Los pesos lo corrigen.
- **El error estándar:** 0.24 puntos si finges una muestra simple, 0.68 con el diseño completo. El efecto de diseño es 7.8: los 34,099 hogares informan como unos 4,400.
- **De dónde sale ese 7.8:** los pesos desiguales explican un factor de 3.2; el resto, unas 2.4 veces, es el parecido entre vecinos menos lo que ayudan los estratos.
- **Capítulo 13:** linealización, 0.68; jackknife, 0.68; bootstrap de conglomerados, 0.69. Tres caminos, un número.
- **Trampa útil:** si se olvidan los estratos, el error sube a 0.85.

### Ejercicio 5. PROGRESA (capítulos 4 y 9)

**Dato real.** Niños de 6 a 17 años de hogares pobres, 505 aldeas de México.

| Matrícula | 1997, antes | 1998, después |
|---|---|---|
| Aldeas con programa | 82.3 % | 84.6 % |
| Aldeas de comparación | 81.5 % | 80.8 % |

> ¿Cuánto subió la matrícula por el programa?

- **Con el sorteo:** 84.6 − 80.8 = 3.9 puntos en 1998 (con todos los decimales).
- **Con diferencias en diferencias:** 3.1 puntos. Descuenta los 0.8 que ya había antes.
- **La parte que importa a un muestrista:** se sortearon aldeas, no niños. El error estándar por niño es 0.46 y por aldea 1.04. Es el efecto de diseño del capítulo 2, que vuelve en evaluación.
- **Error que conviene provocar:** comparar solo antes y después en las aldeas con programa da 2.4 puntos. Pierde lo que cayó la matrícula donde no hubo programa.

### Ejercicio 6. Ser Pilo Paga (capítulo 10)

**Dato real.** 23,132 estudiantes colombianos con puntaje suficiente en el examen Saber 11 de 2014. La beca exigía además un puntaje SISBEN bajo cierto corte.

> A cada lado del corte los estudiantes se parecen. De un lado podían pedir la beca y del otro no. ¿Qué cambió?

- **Recibir la beca:** salta de 0 a unos 62 de cada 100.
- **Entrar a la educación superior:** sube unos 26 puntos (ventana de 10 puntos de SISBEN).
- **Efecto en quienes la usaron por quedar del lado elegible:** 25.5 ÷ 62.6, unos 41 puntos. Con ventanas de 5 y 20 puntos sale 47 y 45. El paquete `rdrobust` da 43 con error de 3.
- **Interacción:** un control mueve la ventana. Más ancha tiene más gente, menos parecida. El número cambia y el estudiante ve cuánto depende de esa elección.
- **Cuidado al rotular:** el archivo invierte el signo del puntaje, así que los elegibles quedan a la derecha. El texto del libro habla de instituciones «de alta calidad», pero el código rotula el resultado como «cualquier institución de educación superior». Hay que resolverlo antes de publicar la ficha.

### Ejercicio 7. ¿Quién heredó los votos? (capítulos 6 y 8)

**Dato real.** 75,712 mesas presentes en las dos vueltas de 2021. Las mesas conservan a sus electores.

> Proyecta los votos de Perú Libre en la segunda vuelta sobre los de todos los partidos en la primera. El ajuste es excelente: R² de 0.92. ¿Puedes leer cada coeficiente como «la parte de esos votantes que se pasó a Perú Libre»?

- **Respuesta:** no, y los propios números lo delatan. Nueve de los veinte coeficientes caen fuera de 0 a 1. El de Perú Libre sale 1.18 y el de Fuerza Popular −0.20. Nadie puede pasarse en un 118 %.
- **Lo que se aprende:** la proyección es correcta como cuenta (el residuo queda perpendicular a todas las columnas) y equivocada como relato. Mezcla cómo votan las personas con dónde viven. Es la falacia ecológica.
- **Para un politólogo es la mejor ficha del capítulo 6:** une la geometría con un error frecuente al leer elecciones.

### Ejercicio 8. Lima como variable omitida (capítulo 8)

**Dato real.** Mesas del Perú, segunda vuelta de 2021.

- **Regresión corta:** por cada punto más de participación, 0.43 puntos menos de Perú Libre.
- **Con un indicador de Lima y Callao:** 0.12 puntos menos.
- **La fórmula calza exacta:** sesgo = −25.0 × 0.01246 = −0.311, que es la resta entre los dos coeficientes. El primer número es lo que pesa Lima; el segundo, cuánto más «limeña» es una mesa por cada punto de participación.
- **Cierre honesto:** controlar por Lima no vuelve causal el 0.12.

### Dos ejercicios cortos

- **Riqueza en un número (capítulo 14):** el primer componente de 16 bienes del hogar reúne 31 % de la varianza y tiene una correlación de 0.88 con el índice de riqueza que trae la ENDES.
- **El sorteo contra la comparación a mano (capítulo 10):** en NSW, el sorteo dice que la capacitación subió el ingreso en 1,794 dólares (error de 671). Al comparar con la población general de la CPS sale una pérdida de 8,498. Mismo programa, signo contrario.

### Código en R para la base completa

No lo pude correr, porque aquí no hay R. La cuenta es la misma que comprobé en Python.

```r
library(haven); library(dplyr); library(survey)

# ENDES 2017: internet en el hogar
hogar <- read_sav("RECH0.SAV") |> zap_labels() |>
  select(HHID, HV001, HV005, HV022, HV024) |>
  left_join(read_sav("RECH23.SAV") |> zap_labels() |> select(HHID, SH61Q), by = "HHID") |>
  filter(HV005 > 0) |>
  mutate(peso = HV005 / 1e6, internet = as.numeric(SH61Q))

endes <- svydesign(ids = ~HV001, strata = ~interaction(HV022, HV024, drop = TRUE),
                   weights = ~peso, data = hogar, nest = TRUE)
svymean(~internet, endes, deff = "replace")
```

```r
# ENAHO, Sumaria: gasto mensual por persona
sumaria <- read_dta("sumaria-2024.dta") |> zap_labels() |>
  mutate(dep = substr(ubigeo, 1, 2), gasto = gashog2d / (12 * mieperho))

enaho <- svydesign(ids = ~conglome, strata = ~interaction(dep, estrato, drop = TRUE),
                   weights = ~I(factor07 * mieperho), data = sumaria, nest = TRUE)
options(survey.lonely.psu = "adjust")
svymean(~gasto, enaho, deff = "replace")
```

Cruzar departamento con estrato es mi lectura de la ficha técnica, que describe una muestra estratificada e independiente por departamento. No es una instrucción del INEI.

### Los recortes que ya están hechos

En la carpeta `13-datos`, junto al informe:

| Archivo | Filas | Tamaño | Columnas |
|---|---|---|---|
| `jesus_maria_mesas_2021.csv` | 364 | 25 KB | mesa, local, electores, emitidos, válidos, dos partidos, blancos, nulos, impugnados |
| `mesas_peru_2021.csv.gz` | 86,253 | 469 KB | departamento, local, electores, emitidos, válidos, Perú Libre |
| `departamentos_2021.csv` | 30 | 1 KB | mesas y votos |
| `endes2017_internet_por_conglomerado.csv` | 3,174 | 102 KB | estrato, hogares, con internet, peso, peso con internet |
| `ser_pilo_paga_tramos.csv` | 42 | 1 KB | tramo de 2 puntos, casos, beca, matrícula |

Volví a calcular los ejercicios 2 y 4 solo con los recortes y dan lo mismo que con la base completa.

**Ficha de procedencia para cada recorte.** Sirve de plantilla:

```json
{
  "id": "jesus-maria-2021",
  "titulo": "Mesas de Jesús María, segunda vuelta 2021",
  "fuente": "Oficina Nacional de Procesos Electorales (ONPE)",
  "licencia": "ODC-BY",
  "tipo": "poblacion",
  "unidad": "mesa",
  "filas": 364,
  "diseno": null,
  "copia": "actas publicadas antes del cierre; faltan 1,148 votos en el total nacional",
  "capitulos": [1, 15]
}
```

En una encuesta, `tipo` pasa a `muestra` y `diseno` lleva peso, estrato y conglomerado. Con eso la app puede negarse a mostrar un error estándar simple cuando la base no lo permite, y explicar por qué.

## 4. Lo que conviene descartar

- **Latinobarómetro y LAPOP dentro de la app:** sus condiciones restringen compartir los archivos. Sirven para trabajar en R.
- **Una base distinta por capítulo:** obliga a aprender quince cuestionarios. Cuatro fuentes alcanzan.
- **Un dato real en el capítulo 5:** se vería forzado. El faro que se deforma enseña mejor.
- **La muestra de PROGRESA de GitHub como fuente final:** sirvió para comprobar, pero no tiene licencia ni procedencia oficial.
- **HISP como si fuera un caso real:** es ficticio.
- **Una conexión en vivo al INEI o la ONPE:** la app dejaría de funcionar cuando cambien sus enlaces. Mejor recortes guardados.
- **El voto como variable por defecto en el capítulo 1:** la participación enseña lo mismo sin poner la política delante. El voto entra en el 2, donde el margen estrecho es la lección.

## 5. Qué no se pudo comprobar y qué decide Gonzalo

**No se pudo leer o comprobar:**
- El portal de microdatos del INEI, los ZIP de la ONPE, el de Dell y el Dataverse de Harvard no se pudieron descargar desde aquí. No calculé nada con la ENAHO.
- El repositorio de la PUCP bloqueó la lectura automática, así que no sé si el Instituto de Opinión Pública publica bases en SPSS. Él puede averiguarlo más rápido.
- No confirmé en la OCDE el número de réplicas de PISA 2022 ni sus condiciones de uso.
- Varias fichas técnicas largas se leyeron por tramos, sobre todo las de ENIGH, CASEN y ERCE.
- La ficha de la ENAHO 2024 tiene cifras que no cuadran entre sí: 36,594 viviendas en total, pero 36,620 al sumar panel y no panel.

**Le toca a Gonzalo:**
1. Si quiere las elecciones de 2021 como hilo de los capítulos 1, 2, 3 y 8. Yo lo haría: es su tema y es una población completa que ya quedó lista. Si prefiere algo menos político, el Censo Educativo cumple el mismo papel.
2. Si baja él los archivos oficiales (ENAHO, ENDES y los de la ONPE) desde su Mac, para reemplazar las copias de terceros.
3. Si deja `latb2023.csv` fuera de su repositorio público, que es lo que piden las condiciones de Latinobarómetro.
