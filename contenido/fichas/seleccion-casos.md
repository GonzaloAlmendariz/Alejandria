---
en: purposeful sampling, purposive sampling
simbolos: [k, p]
alias: [selección intencional, muestreo intencional, muestra cualitativa, muestreo teórico, máxima variación, caso típico, caso crítico, caso extremo, purposive sampling]
preguntas: ["¿Cómo elijo a quién entrevistar en profundidad?", "¿Por qué no sortear en un estudio cualitativo?", "¿Qué es la máxima variación?"]
respuesta: "Es elegir pocos casos por lo que cada uno puede enseñar. La regla se decide y se escribe antes de salir, y depende de la pregunta."
formula: |
  $$P(\text{falta})=\n{1}{(1-\n{2}{p})}^{\n{3}{k}}$$
  1 abajo | que un caso sorteado sea de otro tipo
  2 arriba | qué parte de los casos es del tipo que buscas
  3 arriba | cuántos casos puedes visitar
  lee | la probabilidad de que un sorteo de pocos casos no traiga ninguno del tipo que te interesa.
figura: seleccion-casos
confunde:
  - [mal-elegidos, "**\"Si no se sorteó, la selección no sirve.\"** Es falso cuando la pregunta es cómo ocurre algo. Con 6 comunidades, un sorteo puede dejar fuera justo la que explica el problema. Lo que no se puede hacer con casos elegidos es calcular un porcentaje de la población."]
---
## La idea
Un estudio cualitativo visita pocos lugares y conversa con pocas personas. Un sorteo reparte bien cuando la muestra es grande. Con seis casos puede salir cualquier cosa. Por eso los casos se **eligen con una regla**, y la regla sale de la pregunta:

| Quieres saber | Regla | Ejemplo |
|:--|:--|:--|
| Qué tienen en común lugares muy distintos | **Máxima variación** | Una comunidad grande y una chica, una cercana y una lejana |
| Cómo funciona en un lugar común | **Caso típico** | La que está cerca del promedio en todo |
| Por qué a unos les va muy bien o muy mal | **Casos extremos** | Las dos con más asistencia y las dos con menos |
| Si algo falla incluso donde todo ayuda | **Caso crítico** | El centro con más personal y presupuesto |
| Cómo vive esto un grupo preciso | **Homogéneos** | Solo madres primerizas |
| Si tu explicación resiste | **Caso contrario** | Una comunidad donde esperas que no se cumpla |

Se pueden combinar por etapas. Lo usual es empezar con variedad y después ir a pocos casos parecidos, para entender un mecanismo.

**Entrevistar a quien aceptó primero** es una selección por comodidad. No responde a ninguna pregunta. Si fue lo único posible, se dice.

## Un ejemplo resuelto
Un programa trabaja en 30 comunidades. Solo 3 están a más de cuatro horas del centro de salud, y puedes visitar 6. Si las sorteas, ¿qué probabilidad hay de no ver ninguna lejana?
:::anota
$$\n{1}{0.9^6}=\n{2}{0.53}$$
1 abajo | cada una es cercana 9 de cada 10 veces
2 arriba | más de la mitad de los sorteos
:::
La cuenta exacta, sin repetir comunidades, da 0.50.

**La regla elegida:** tamaño (chica, grande) por distancia (cerca, media, lejos). Son $2\times3=6$ combinaciones y una comunidad en cada una. Dentro de cada combinación, si hay varias, **se sortea**: así nadie puede decir que elegiste a la que te convenía.

## Problemas
### Riesgo de un sorteo pequeño
El 20 % de las escuelas de una red tiene un solo docente. Sorteas 5 escuelas de una red muy grande. ¿Con qué probabilidad no sale ninguna de ese tipo, en %?
:::respuesta 32.8 %
Correcto. Una de cada tres veces te quedarías sin ver ese tipo de escuela.
:::
:::si 0
Una de cada cinco es solo el promedio. El sorteo puede apartarse.
:::
:::si 67.2
Esa es la probabilidad de que salga al menos una.
:::
:::pista
¿Con qué probabilidad es de otro tipo cada una de las cinco?
:::
:::solución
$$0.8^5=0.328$$
:::
### Elección de la regla
Un programa de tutorías funcionó en promedio. En 4 de 60 escuelas las notas bajaron. Quieres saber por qué. ¿Qué escuelas visitas?
:::opciones
- Las 4 donde bajaron y otras 4 parecidas donde subieron :: Correcto. La comparación muestra qué cambia entre unas y otras.
- 8 escuelas sorteadas entre las 60 :: Lo más probable es que salga una o ninguna de las 4.
- Las 4 donde bajaron :: Sin comparar, cualquier cosa que tengan en común parecerá la causa, aunque también esté en las demás.
:::
:::pista
¿Cómo sabrías que lo que viste ahí no pasa también en las otras?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **No da porcentajes.** "4 de los 6 centros no tenían agua" describe a esos seis. Para "el 67 % de los centros" hace falta una muestra con probabilidades conocidas: [[inclusion|probabilidad de inclusión]].
- **Un caso extremo no describe a los demás.** Sirve para encontrar explicaciones que luego se buscan en otros.
- **Que otro elija por ti** cambia la muestra. Si la lista la da el jefe del programa, llegarán los casos que él quiere mostrar.
- **Si las personas llegan recomendadas por otras,** revisa los [[referidos|referidos]]: se parecen entre sí.

## En R
```r
round(.9^6, 2)                                     # 0.53
round(choose(27, 6) / choose(30, 6), 2)            # 0.50, sin repetir comunidades
set.seed(36)
d <- expand.grid(tam = c("chica", "grande"), dist = c("cerca", "media", "lejos"), n = 1:5)
casos <- do.call(rbind, lapply(split(d, d[c("tam", "dist")]), \(g) g[sample(nrow(g), 1), ]))
nrow(casos)                                        # 6, una por combinación
```

## Para el informe
:::anota
"Se visitaron seis comunidades, {1:una por cada combinación de tamaño y distancia}. {2:Los resultados describen esos casos y no se expresan en porcentajes}."
1 arriba | la regla, escrita antes de salir
2 abajo | hasta dónde llegan
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4012002" target="_blank" rel="noreferrer">Palinkas y otros (2015)</a>, abierto y en inglés. Ordena las estrategias según busquen parecidos o diferencias, y muestra cómo combinarlas por etapas.
