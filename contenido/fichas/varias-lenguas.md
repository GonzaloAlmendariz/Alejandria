---
en: multilingual survey, bilingual interviewers
simbolos: []
alias: [encuesta en varias lenguas, encuestador bilingüe, encuesta en quechua, intérprete, lenguas originarias en una encuesta, bilingual interviewer, interpreter]
preguntas: ["¿Cuándo necesito encuestadores que hablen quechua?", "¿Sirve que un vecino traduzca la entrevista?"]
respuesta: "Es una encuesta donde cada persona elige la lengua de su entrevista. Aunque pocos la necesiten, muchos conglomerados tendrán a alguien, y cada equipo debe poder atenderlo."
formula: |
  $$P=1-\n{1}{(1-p)}^{\n{2}{b}}$$
  1 abajo | que una vivienda no la necesite
  2 arriba | viviendas por conglomerado
  lee | la probabilidad de que un conglomerado tenga al menos una entrevista en la otra lengua es uno menos la de que ninguna vivienda la necesite.
figura: varias-lenguas
confunde:
  - [traduccion, "**\"El cuestionario ya está traducido, así que estamos listos.\"** Es falso. Falta quien lo lea bien en esa lengua y llegue a la casa correcta. En la otra ficha está cómo traducirlo. Aquí, cómo se reparte el equipo."]
---
## La idea
Casi 3.4 millones de personas en el Perú tienen el quechua como lengua materna, el 13.9 %, y el 1.7 %, el aimara. Muchas contestan bien en castellano. Otras pueden y prefieren no hacerlo, y otras no pueden.

**Lo que suele pasar sin un plan:** quien encuesta no entiende y marca "no califica", o le pide a un nieto que traduzca. La primera salida borra a la persona. La segunda la cambia.

**Qué hace un intérprete improvisado.** Un informe del censo de Estados Unidos observó entrevistas con ayuda de familiares y vecinos. Encontró que:
- quitaban partes de la pregunta, como "en la semana pasada";
- contestaban ellos, sin preguntarle a la persona;
- resumían lo de una persona como si valiera para toda la casa.

**Cómo se planifica:**
1. **Se pregunta la preferencia,** y no se deduce de la cara ni del apellido: "¿En qué lengua prefiere conversar?".
1. **Cada equipo lleva a alguien que hable la lengua local,** en su variante. Se le toma una prueba leyendo el cuestionario.
1. **Se anota la lengua de cada entrevista,** y si cambió a la mitad. En una encuesta a latinos en Estados Unidos cambió el 17 %.

## Un ejemplo resuelto
Son datos inventados. En una provincia, el 10 % de las viviendas prefiere la entrevista en quechua. Cada conglomerado tiene 12 viviendas.
:::anota
$$1-\n{1}{0.9^{12}}=1-0.282=71.8\,\%$$
1 abajo | ninguna de las doce la necesita
:::
**Siete de cada diez conglomerados tendrán al menos una,** aunque sea una de cada diez viviendas. Una sola brigada bilingüe para toda la provincia no alcanza a llegar.

**La cuenta supone que están repartidas.** En la realidad se juntan: hay comunidades enteras y zonas sin nadie. Entonces la cifra baja, y con el censo se sabe a dónde mandar a cada equipo.

## Problemas
### Conglomerados con al menos una
El 5 % de las viviendas necesita la entrevista en otra lengua. Cada conglomerado tiene 20 viviendas y están repartidas al azar. ¿En qué porcentaje de los conglomerados habrá al menos una?
:::respuesta 64.2 0.2
Correcto.
:::
:::si 100
Sumaste 5 % veinte veces. En promedio hay una por conglomerado, y en unos hay dos y en otros, ninguna.
:::
:::si 35.8
Esa es la parte de conglomerados sin ninguna.
:::
:::pista
$1-0.95^{20}$.
:::
:::solución
$$1-0.358=64.2\,\%$$
:::
### Encuestadores que hablan la lengua
Son 1200 entrevistas y el 18 % será en quechua. Cada encuestador hace 6 al día y trabaja 12 días. ¿Cuántos encuestadores que hablen quechua hacen falta, como mínimo?
:::respuesta 3
Correcto. Es el mínimo por carga. Si los conglomerados están lejos entre sí, hacen falta más.
:::
:::si 36
Falta dividir entre los 12 días de trabajo.
:::
:::si 17
Esos son todos los encuestadores del estudio.
:::
:::pista
$0.18\cdot1200=216$ entrevistas, y cada uno hace 72.
:::
:::solución
$$\frac{216}{72}=3$$
:::
### Una nieta que traduce
Una señora habla solo quechua. Su nieta de 12 años se ofrece a traducir una entrevista sobre gastos y violencia en la casa. ¿Qué hace quien encuesta?
:::opciones
- Agradece, acuerda otra visita con alguien que hable quechua y lo anota :: Correcto. La entrevista espera, y la señora puede hablar sin que la oiga su familia.
- Acepta, y anota que hubo intérprete :: Una niña no debe traducir preguntas de violencia, y la señora no contestará lo mismo delante de ella.
- Reemplaza la vivienda por la de al lado :: La muestra perdería justo a quienes hablan solo quechua.
:::
:::pista
¿Quién oiría la respuesta?
:::
:::solución
La primera. Con temas sencillos, un adulto que solo ayude a entender puede servir, y se registra.
:::

## Cuándo no vale
- **La lengua materna no es la preferida.** Usar el porcentaje del censo como número de entrevistas en quechua da de más.
- **Hablarla no es leerla en voz alta.** Mucha gente que habla quechua nunca lo leyó. Se practica con el cuestionario grabado.
- **Lenguas con pocos hablantes.** A veces nadie del equipo la habla. Se trabaja con un intérprete formado y se dice en el informe.
- **Comparar por lengua.** Quienes contestan en quechua viven en otros lugares y tienen otra edad. Eso explica parte de la diferencia.

## En R
```r
al_menos_una <- function(p, b) 1 - (1 - p)^b
round(100 * al_menos_una(c(0.10, 0.05), c(12, 20)), 1)      # 71.8 64.2
0.18 * 1200 / (6 * 12)                                      # 3
```

## Para el informe
:::anota
"{1:El 17 % de las entrevistas se hizo en quechua}, a pedido de la persona. {2:Todos los equipos tuvieron un encuestador que lo habla}. {3:En 6 entrevistas ayudó un familiar}."
1 arriba | la lengua que se usó de verdad
2 abajo | cómo se atendió
3 abajo | las que se hicieron con ayuda
:::

## Dónde leerlo
- <a href="https://www.census.gov/content/dam/Census/library/working-papers/2007/adrm/ssm2007-04.pdf" target="_blank" rel="noreferrer">Pan, intérpretes en entrevistas del censo de Estados Unidos</a>, abierto. Los errores observados y cómo prepararlos.
- <a href="https://www.surveypractice.org/article/128373.pdf" target="_blank" rel="noreferrer">Saavedra Cisneros, cambio de lengua durante la entrevista</a>, abierto. Quiénes cambian y por qué anotarlo.
- <a href="https://www.elperuano.pe/noticia/127783-el-139-de-la-poblacion-del-peru-tiene-como-lengua-materna-el-quechua" target="_blank" rel="noreferrer">El Peruano, lenguas maternas en el país</a>, abierto. De ahí salen las dos cifras.
