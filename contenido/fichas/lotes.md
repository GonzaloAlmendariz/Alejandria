---
en: lot quality assurance sampling (LQAS)
simbolos: [d]
alias: [LQAS, lotes, control por lotes, muestreo por lotes, clasificación, regla de decisión, 19 entrevistas, supervisión de distritos, lot quality assurance sampling]
preguntas: ["¿Puedo evaluar un distrito con 19 entrevistas?", "¿Qué es LQAS?", "¿Cómo clasifico zonas con muestras pequeñas?"]
respuesta: "Es una regla para clasificar zonas con muy pocas entrevistas: si al menos $d$ de $n$ cumplen, la zona pasa. Clasifica y no mide el porcentaje."
formula: |
  $$P(\text{pasa})=\sum_{x=\n{1}{d}}^{n}\n{2}{\binom nx}\,\n{3}{p^x(1-p)^{n-x}}$$
  1 abajo | desde el mínimo que la regla exige
  2 arriba | de cuántas maneras salen $x$ que cumplen
  3 abajo | qué probabilidad tiene cada una
  lee | la probabilidad de que cumplan al menos $d$ de las $n$ personas, si en la zona cumple una parte $p$.
figura: lotes
confunde:
  - [intervalo, "**\"El distrito pasó, así que llegó al 80 %.\"** Es falso. Con la regla de 13 de 19, un distrito con 65 % pasa casi la mitad de las veces. Pasar dice que está lejos de 50 %. Para saber el porcentaje hace falta un intervalo."]
---
## La idea
Un programa quiere saber en cuáles de sus 30 distritos va mal la vacunación. Una encuesta de 400 en cada uno no se puede pagar. El **muestreo por lotes** (*LQAS*) viene del control de calidad en fábricas: se mira una muestra chica y se decide si el lote pasa.

Se fijan **dos valores,** uno claramente bueno y otro claramente malo, y cuánto se acepta fallar en cada uno. De ahí salen $n$ y $d$. La regla más conocida es **13 de 19**, para distinguir 80 % de 50 %:

| Cobertura real | Probabilidad de pasar | |
|:--|:--|:--|
| 80 % | 93 % | Falla 7 de cada 100 veces |
| 70 % | 67 % | |
| 65 % | 48 % | Como tirar una moneda |
| 60 % | 31 % | |
| 50 % | 8 % | Pasa por error 8 de cada 100 veces |

**Entre los dos valores está la zona gris.** Ahí el resultado depende sobre todo del azar, y la regla no promete nada.

**Las zonas se pueden juntar.** Con 30 distritos de 19 personas hay 570 entrevistas, y con sus pesos se calcula un porcentaje para todo el programa con su intervalo. Para eso sirve muy bien.

## Un ejemplo resuelto
En un distrito cumplen 14 de 19. Pasa la regla. ¿Llegó a la meta de 80 %?

El porcentaje observado es $14/19=74\,\%$ y su intervalo exacto va de 49 a 91 %. **Con 14 de 19 no se puede afirmar que llegó a 80 %.** Se puede decir que muy probablemente está por encima de 50 %.

El mínimo de la regla, $13/19=68\,\%$, ya es menor que la meta. Así se diseñó: para no castigar por azar a un distrito con 80 %. El precio es dejar pasar a otros con 65 o 70 %.

## Problemas
### Probabilidad de pasar
Una supervisora revisa 5 fichas de cada posta y la aprueba si al menos 4 están completas. En una posta el 80 % está completo. ¿Con qué probabilidad pasa, en %?
:::respuesta 73.7 %
Correcto. Una posta buena queda reprobada una de cada cuatro veces.
:::
:::si 41
Esa es la de exactamente 4. Falta sumar la de las 5.
:::
:::si 32.8
Esa es la de las 5 completas. Con 4 también pasa.
:::
:::pista
Suma dos casos: 4 de 5 y 5 de 5.
:::
:::solución
:::anota
$$\n{1}{5}\cdot0.8^4\cdot0.2+\n{2}{0.8^5}=0.410+0.328=0.737$$
1 arriba | la incompleta puede ser cualquiera de las cinco
2 abajo | todas completas
:::
:::
### Titular del informe
De 30 distritos, 24 pasaron la regla de 13 de 19. ¿Qué se puede escribir?
:::opciones
- "24 distritos se clasificaron como aceptables", con la regla y sus errores :: Correcto. Dice lo que la regla hace.
- "El 80 % de los distritos llegó a la meta de 80 %" :: Pasar no es llegar a 80 %. Varios pueden estar en 65 o 70 %.
- "La cobertura del programa es 80 %" :: Contar distritos que pasan no da la cobertura. Esa sale de juntar las 570 entrevistas con sus pesos.
:::
:::pista
¿Qué afirma la regla sobre un distrito con 65 %?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Las 19 personas tienen que salir de toda la zona,** una por una. Si se toman en dos o tres barrios, el error sube y hay que diseñar la regla con el [[icc|parecido dentro del barrio]].
- **Para comparar un distrito consigo mismo un año después** no alcanza. Pasar de "no pasa" a "pasa" ocurre por azar muy seguido.
- **Qué error se cuida primero es una decisión.** La regla usual protege al distrito de ser reprobado por azar. Un crítico propone cuidar primero a la población que se quedaría sin atención.
- **Llamar "óptimo" al 19 confunde:** sirve para 80 contra 50. Con 80 contra 70 harían falta muchas más.

## En R
```r
pasa <- function(p, n = 19, d = 13) 1 - pbinom(d - 1, n, p)
round(pasa(c(.8, .7, .65, .6, .5)), 2)   # 0.93 0.67 0.48 0.31 0.08
binom.test(14, 19)$conf.int              # 0.49 0.91
```

## Para el informe
:::anota
"Con 19 personas por distrito y un mínimo de 13, {1:un distrito con 80 % pasa 93 de cada 100 veces y uno con 50 %, 8}. Entre esos valores {2:la clasificación no es segura}."
1 arriba | los dos errores de la regla
2 abajo | la zona gris, dicha con palabras
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3819670/" target="_blank" rel="noreferrer">Un estudio con datos de Ruanda</a>, abierto y en inglés, enseña a elegir $n$ y $d$ cuando las personas salen de pocos barrios.
- <a href="https://www.technet-21.org/en/resources/journal-article/lqas-user-beware" target="_blank" rel="noreferrer">Rhoda y otros (2010)</a>, en inglés, advierten sobre los usos equivocados. La <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2817093" target="_blank" rel="noreferrer">respuesta de Pagano y Valadez</a> defiende el método.
