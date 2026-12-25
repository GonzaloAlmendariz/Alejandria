---
en: victimization survey, dark figure of crime
simbolos: [v, d]
alias: [victimización, encuesta de victimización, delitos no denunciados, cifra oculta, cifra negra, denuncias, inseguridad ciudadana, percepción de inseguridad, victimization survey, dark figure]
preguntas: ["¿Las denuncias dicen cuántos delitos hay?", "¿Subieron los robos o se denuncia más?", "¿Cómo pregunto si alguien fue víctima?"]
respuesta: "Es la parte de la población que sufrió un delito en un año, lo haya denunciado o no. Se conoce por encuesta, porque la mayoría no denuncia."
formula: |
  $$\text{denuncias}=\n{1}{N}\cdot\n{2}{v}\cdot\n{3}{d}$$
  1 abajo | población
  2 arriba | parte que fue víctima
  3 abajo | parte de las víctimas que denuncia
  lee | si suben las denuncias, pudo subir el delito, o pudo subir la costumbre de denunciar.
figura: victimizacion
confunde:
  - [incidencia, "**\"Las denuncias subieron 50 %, así que hay 50 % más delitos.\"** Es falso si cambió cuánta gente denuncia. En la otra ficha se separa a cuántos les pasa de cuántas veces ocurre. Aquí se agrega cuántos lo cuentan a la policía."]
---
## La idea
Una comisaría cuenta denuncias. Una encuesta pregunta a la gente qué le pasó. En el Perú urbano, en 2025, el **25.3 %** de la población de 15 años a más dijo haber sido víctima de algún delito en los últimos doce meses. De las víctimas, denunció el **19.5 %**. El motivo más frecuente para no hacerlo fue "es una pérdida de tiempo".

**De cada 1000 personas, 253 fueron víctimas y unas 49 denunciaron.** La policía conoce una quinta parte.

**Tres cifras que se confunden:**
- **Víctimas:** personas a las que les pasó al menos una vez.
- **Delitos:** veces que pasó. A una persona le pueden robar tres veces.
- **Percepción de inseguridad:** gente que cree que le va a pasar. Suele ser mucho mayor, y no siempre se mueve con las otras.

**Cómo se pregunta:**
1. Primero una lista de delitos, uno por uno, en palabras simples: "¿Le quitaron el celular en la calle?".
2. Solo al terminar la lista, los detalles de cada caso. Si se intercalan, la gente aprende que decir "sí" alarga la entrevista.
3. Antes, "¿en los últimos cinco años?". Después, "¿y en los últimos doce meses?". La primera pregunta no se analiza. Sirve para que los casos viejos no se cuelen en el último año.

## Un ejemplo resuelto
Son datos inventados. En un distrito de 100 000 adultos se abrió una comisaría nueva.

| | Antes | Después |
|:--|--:|--:|
| Víctimas, por encuesta | 25 % | 22 % |
| De ellas, denuncia | 16 % | 25 % |
| Denuncias | 4000 | 5500 |

:::anota
$$100\,000\cdot\n{1}{0.22}\cdot\n{2}{0.25}=5500$$
1 abajo | bajó
2 arriba | subió más
:::
**Las denuncias subieron 38 % y las víctimas bajaron.** Con solo el registro policial, la comisaría habría parecido un fracaso.

## Problemas
### Víctimas detrás de las denuncias
En un año hubo 300 denuncias en un distrito. Según la encuesta, denuncia el 24 % de las víctimas. ¿Cuántas víctimas hubo?
:::respuesta 1250
Correcto.
:::
:::si 72
Multiplicaste. Las 300 ya son el 24 % de las víctimas.
:::
:::si 300
Esas son las que denunciaron.
:::
:::pista
$300/0.24$.
:::
:::solución
$$\frac{300}{0.24}=1250$$
Se supone una denuncia por víctima. Si alguien denunció dos veces, hay menos víctimas.
:::
### Robo del año pasado
Una persona cuenta un robo "de hace unos meses". Fue hace catorce. Muchos hacen lo mismo. ¿Qué pasa con la tasa de doce meses?
:::opciones
- Sale más alta de lo que es :: Correcto. Los delitos graves se recuerdan más cerca de lo que ocurrieron, y entran casos de otro año.
- Sale más baja :: Eso pasa con los delitos leves, que se olvidan.
- No cambia, porque unos compensan a otros :: Aquí el error va casi siempre hacia el mismo lado.
:::
:::pista
¿Ese robo debía contarse?
:::
:::solución
La primera. Se ayuda con una fecha conocida, como Fiestas Patrias, o con la pregunta de cinco años antes. Es el mismo problema del [[recuerdo|período de recuerdo]].
:::

## Cuándo no vale
- **Homicidios.** La víctima no contesta. Se usan registros.
- **Violencia en el hogar.** Una encuesta general la mide muy mal. Tiene su propio protocolo: [[violencia-encuesta|encuestas sobre violencia]].
- **Delitos raros en un distrito.** Con 400 entrevistas y 2 % de víctimas hay ocho casos.
- **Se comparan encuestas con otra lista de delitos.** Una lista más larga encuentra más víctimas.
- **Se usa como ranking de policías.** Que se denuncie más puede ser una buena noticia.

## En R
```r
den <- function(N, v, d) N * v * d
a <- den(1e5, .25, .16); b <- den(1e5, .22, .25)
c(antes = a, despues = b, cambio = round(100 * (b / a - 1)))      # 4000 5500 38
round(1000 * .253 * c(victimas = 1, denuncian = .195))            # 253 49
300 / .24                                                         # 1250
```

## Para el informe
:::anota
"El 22 % de los adultos {1:fue víctima de al menos un delito en los últimos doce meses}, tres puntos menos que antes. Denunció el 25 %. {2:El aumento de denuncias responde a que se denuncia más}, {3:no a que haya más delitos}."
1 arriba | por encuesta
2 abajo | la lectura correcta
3 abajo | la que se quiere evitar
:::

## Dónde leerlo
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib2076/cap01.pdf" target="_blank" rel="noreferrer">INEI, Victimización en el Perú 2025, capítulo 1</a>. Víctimas, denuncias y motivos para no denunciar.
- <a href="https://publications.iadb.org/bitstream/handle/11319/7225/IDB_TN_866_Victimization%20Surveys%20101_final.pdf?sequence=1" target="_blank" rel="noreferrer">BID, guía de encuestas de victimización</a>, abierta y en inglés. El orden de las preguntas y la de cinco años.
