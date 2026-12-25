---
en: document analysis, document review
simbolos: []
alias: [análisis documental, revisión documental, revisión de documentos, actas, normas y planes, document analysis, document review, análisis de documentos]
preguntas: ["¿Cómo se analizan documentos de una institución?", "¿Cómo se eligen los documentos si son miles?"]
respuesta: "Es leer actas, normas o informes con un método: cuáles entran, qué se anota de cada uno y para qué fueron escritos. Dicen lo que la institución quiso dejar escrito."
formula: |
  $$\text{total}=\sum\n{1}{N_t}\cdot\n{2}{p_t}$$
  1 abajo | documentos que hay de cada tipo
  2 arriba | parte de los leídos que habla del tema
  lee | se suma, tipo por tipo, los documentos que hay por la parte que habla del tema.
figura: revision-documentos
confunde:
  - [semana-construida, "**\"Lo que dice el documento es lo que pasó.\"** Es falso: es lo que alguien quiso o debió escribir. En la otra ficha se eligen días para leer noticias. Aquí, documentos de varios tipos, cada uno con su autor y su razón."]
---
## La idea
Un proyecto de ocho años deja planes, actas, informes y correos. Ahí está lo que nadie recuerda igual. Una guía para estudios de políticas lo ordena en cuatro pasos:

1. **Preparar.** Tema, fechas, dónde se busca y cuántos se pueden leer. Se guarda cada archivo con el mismo patrón de nombre: autor, fecha, tema.
2. **Extraer.** Una fila por documento y una columna por pregunta. Se empieza con pocas columnas.
3. **Analizar** mientras se extrae. Qué se repite, qué cambia con el tiempo, qué falta.
4. **Resumir** y comparar con las entrevistas.

**De cada documento se anota también** quién lo escribió, para quién, si es borrador o final, y qué ganaba con decir lo que dice. **Un informe al donante y un acta interna cuentan el mismo mes de dos maneras.**

**Lo que falta es un dato.** Si en cuarenta actas nadie menciona las quejas, puede ser que no hubo, o que no se anotan. Se pregunta.

**¿Cuándo se para?** Cuando los nuevos ya no cambian lo que se entendió. Si se acaba el tiempo antes, el tema era demasiado amplio, y se dice.

## Un ejemplo resuelto
Son datos inventados. Una municipalidad tiene 1200 oficios y 300 actas. Se sortean 60 de cada tipo. Hablan de obras 15 oficios y 30 actas.
:::anota
$$\n{1}{1200}\cdot\frac{15}{60}+\n{2}{300}\cdot\frac{30}{60}=300+150=450$$
1 abajo | cada oficio leído representa a 20
2 abajo | cada acta, a 5
:::
**Son 450 de 1500, el 30 %.** Juntar los 120 leídos daría $\frac{45}{120}=37.5\,\%$, porque las actas están de más en la muestra.

**Los clave no se sortean.** El convenio, el presupuesto y el informe final se leen siempre, aparte.

## Problemas
### Documentos que hablan del tema
Hay 800 informes y 200 actas. Se sortean 40 de cada tipo. Mencionan a las mujeres 10 informes y 20 actas. ¿Cuántos documentos la mencionan en total?
:::respuesta 300
Correcto.
:::
:::si 375
Juntaste los 80 leídos: 30 de 80. Los informes son muchos más y pesan más.
:::
:::si 30
Son los que leíste. Cada uno representa a otros.
:::
:::pista
Cada informe leído representa a 20 y cada acta, a 5.
:::
:::solución
$$800\cdot\frac{10}{40}+200\cdot\frac{20}{40}=200+100$$
:::
### Tiempo de lectura
Hay que leer 120 documentos. Cada uno toma 25 minutos de lectura y 15 de llenar la fila. ¿Cuántas horas son?
:::respuesta 80
Correcto. Dos semanas completas de una persona.
:::
:::si 50
Falta el tiempo de llenar la fila.
:::
:::si 4800
Son los minutos.
:::
:::pista
40 minutos por documento.
:::
:::solución
$$\frac{120\cdot(25+15)}{60}=80$$
:::
### Capacitaciones en el papel
Los informes al donante dicen que se dieron 24 capacitaciones. Las actas internas mencionan 15. ¿Qué se escribe?
:::opciones
- Las dos cifras, y se buscan las listas de asistencia :: Correcto. Cada documento tenía su razón. Una lista firmada se escribió ese día y para otra cosa, y ayuda a decidir.
- 24, es el informe oficial :: Es el documento que más ganaba con un número alto.
- 19.5, el promedio :: Nadie registró 19.5. Promediar esconde el problema.
:::
:::pista
¿Para quién se escribió cada uno?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Se quiere saber cómo se vivió.** Los papeles no lo cuentan. Se entrevista.
- **Solo se encontró lo que está en internet.** Falta lo que no se publica, y eso no es casualidad. En un estudio en Pakistán, el buscador no tenía los diarios en idiomas locales.
- **Hay datos personales.** Se pide permiso y se guarda sin nombres.
- **Lo resumió una máquina.** Se comprueba una parte a mano, como en la [[codificacion-automatica|codificación con IA]].

## En R
```r
N <- c(oficios = 1200, actas = 300); hablan <- c(15, 30); leidos <- 60
c(total = sum(N * hablan / leidos), parte = sum(N * hablan / leidos) / sum(N), juntando = sum(hablan) / 120)     # 450 0.3 0.375
c(800 * 10 / 40 + 200 * 20 / 40, 120 * (25 + 15) / 60)     # 300 80
```

## Para el informe
:::anota
"Se leyeron {1:120 de 1500 documentos, sorteados por tipo, y los 9 principales completos}. {2:El 30 % habla de obras}. {3:Son textos de la propia municipalidad, y se compararon con 14 entrevistas}."
1 arriba | cómo se eligieron
2 abajo | llevado al total, por tipo
3 abajo | quién habla en ellos
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7886435" target="_blank" rel="noreferrer">Dalglish, Khalid y McMahon (2020)</a>, abierto y en inglés. Los cuatro pasos, con un estudio de prensa en Pakistán y uno de 103 documentos en Níger.
