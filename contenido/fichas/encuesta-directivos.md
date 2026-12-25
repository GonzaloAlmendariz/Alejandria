---
en: executive survey, survey of managers
simbolos: []
alias: [encuesta a directivos, encuesta a gerentes, encuesta a ejecutivos, encuesta a alcaldes, encuesta a directores, población pequeña, executive survey]
preguntas: ["¿Qué respuesta se espera de una encuesta a gerentes?", "¿Con cuántos directivos alcanza?"]
respuesta: "Es una encuesta a una población pequeña y ocupada. Como se llega a buena parte de ella, el margen baja con una corrección. El problema mayor es quién no contesta."
formula: |
  $$m=1.96\sqrt{\frac{0.25}{r}\n{1}{\Bigl(1-\frac rN\Bigr)}}$$
  1 abajo | la parte que no se entrevistó
  lee | el margen de error, en el peor caso, baja cuando las respuestas son buena parte de la población.
figura: encuesta-directivos
confunde:
  - [encuesta-empresas, "**\"Encuestar gerentes es encuestar empresas.\"** Es falso si la pregunta es sobre ventas o empleo: ahí la unidad es la empresa, y la grande pesa más. Aquí se pregunta qué piensa o decide una persona, y cada una cuenta igual."]
---
## La idea
Los directores de los hospitales de un país, los alcaldes de una región, los gerentes de un rubro. **Son pocos, tienen poco tiempo y alguien filtra sus mensajes.**

**Cuántos contestan.** Una revisión juntó 231 encuestas a ejecutivos publicadas entre 1992 y 2003. En promedio respondió el **34 %**, y venía bajando.

**Qué ayudó:**
- Que el tema les importara.
- Que los invitara alguien de su propio círculo, como un gremio.

**Qué no mostró diferencia:** avisar antes, insistir y personalizar la carta. Son cosas que funcionan con el público general. Sobre los regalos no se pudo saber, porque casi nadie los usó.

**Ventaja de ser pocos.** Si son 200 y contestan 80, ya se tiene al 40 % de la población. El margen baja con la [[fpc|corrección por población finita]].

**Eso no arregla lo principal.** El margen habla del azar. Supone que quienes contestaron son como un sorteo, y un gerente que contesta una encuesta suele tener algo que decir. Siempre se compara a quienes contestaron con toda la lista: tamaño, región y sector.

## Un ejemplo resuelto
Son datos inventados. En un sector hay 300 gerentes. Se invita a todos y contesta el 34 %: son 102.
:::anota
$$1.96\sqrt{\frac{0.25}{102}\Bigl(1-\n{1}{\frac{102}{300}}\Bigr)}=\n{2}{7.9}\text{ puntos}$$
1 abajo | un tercio ya contestó
2 arriba | sin la corrección serían 9.7
:::
**El 60 % dice que contratará el próximo año.** El margen es de 7.9 puntos, si los 198 que faltan se parecen a ellos.

**Si no se parecen,** se miran los extremos. De los 300, 61 dijeron que contratarán. Lo real está entre 20 y 86 %. Una llamada corta a veinte de los que no contestaron dice mucho más que cualquier fórmula.

## Problemas
### Margen con pocos directivos
Un país tiene 200 directores de hospital y contestan 80. ¿De cuántos puntos es el margen de error en el peor caso, con la corrección?
:::respuesta 8.5 0.1
Correcto.
:::
:::si 11
Falta la corrección. Ya contestó el 40 % de la población.
:::
:::si 6.6
Multiplicaste por 0.6. La corrección va dentro de la raíz.
:::
:::pista
$1.96\sqrt{0.25/80\cdot0.6}$.
:::
:::solución
$$1.96\sqrt{0.001875}=8.5\text{ puntos}$$
:::
### Invitaciones necesarias
Se necesitan 90 respuestas de gerentes y se espera que conteste el 30 %. ¿A cuántos hay que invitar?
:::respuesta 300
Correcto. Si en el sector hay menos de 300, se invita a todos y se ajusta la meta.
:::
:::si 27
Ese es el 30 % de 90. Los invitados son más que las respuestas.
:::
:::si 117
Sumaste 30 % a la meta. Se divide entre 0.3.
:::
:::pista
$90/0.3$.
:::
:::solución
$$\frac{90}{0.3}=300$$
:::
### Quién llenó el formulario
Se encuestó por correo a 150 alcaldes sobre sus prioridades. En las llamadas de control, la mitad de los formularios los había llenado un asesor. ¿Qué se hace?
:::opciones
- Se separan los que contestó el alcalde, y se dice cuántos fueron :: Correcto. Para la próxima se pregunta al final quién contestó, y la opinión se pide en persona o por teléfono.
- Nada, porque el asesor conoce al alcalde :: Puede servir para el presupuesto. No para una opinión personal.
- Se descarta todo el estudio :: La otra mitad la contestó el alcalde y sirve, con más margen.
:::
:::pista
¿De quién era la opinión que se buscaba?
:::
:::solución
La primera. En poblaciones ocupadas, delegar es lo normal. Se prevé en el cuestionario.
:::

## Cuándo no vale
- **La lista está vieja.** Los cargos cambian. Invitar a quien ya no está baja la respuesta sin motivo.
- **Anonimato imposible.** Si en una región hay tres hospitales, un cuadro por región dice quién contestó qué. Se agrupa.
- **Preguntas que un sistema ya contesta.** El número de camas está en un registro. A un directivo se le pregunta lo que solo él sabe.
- **Pocos contestan y uno decide todo.** Con cinco empresas que mandan en el sector, valen más cinco [[informantes-clave|entrevistas]] largas.

## En R
```r
margen <- function(r, N) 196 * sqrt(0.25 / r * (1 - r / N))
round(c(margen(102, 300), margen(102, Inf), margen(80, 200)), 1)      # 7.9 9.7 8.5
round(100 * c(61, 61 + 198) / 300)                                    # 20 86
90 / 0.3                                                              # 300
```

## Para el informe
:::anota
"Se invitó {1:a los 300 gerentes del sector} y contestaron 102. {2:Las empresas grandes contestaron más: son el 40 % de las respuestas y el 25 % de la lista}. {3:Los resultados se ajustaron por tamaño}."
1 arriba | sin sorteo: se invitó a todos
2 abajo | en qué se diferencian
3 abajo | qué se hizo
:::

## Dónde leerlo
- <a href="https://iri.hse.ru/data/858/479/1225/Oct%2026%20What%20Not%20to%20Expect%20When%20Surveying..s%20of%20Top%20Manager%20Response%20Rates.pdf" target="_blank" rel="noreferrer">Cycyota y Harrison, encuestas a ejecutivos</a>, abierto. Las 231 encuestas y qué subió la respuesta.
- @lohr(8.6) trata los ajustes por falta de respuesta.
