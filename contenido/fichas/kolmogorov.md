---
en: Kolmogorov-Smirnov test
simbolos: ["D"]
alias: [prueba de Kolmogorov-Smirnov, Kolmogorov-Smirnov test, KS, comparación de dos distribuciones, Lilliefors, Anderson-Darling, función de distribución empírica]
preguntas: ["Los promedios son iguales, pero los datos se ven distintos. ¿Cómo lo pruebo?", "¿Cómo comparo dos distribuciones completas?"]
respuesta: "Compara dos distribuciones enteras. Busca el punto donde los porcentajes acumulados se separan más. Ve diferencias de forma que el promedio esconde."
formula: |
  $$D=\n{1}{31\,\%}-\n{2}{16\,\%}=15\;\text{puntos}$$
  1 arriba | entrevistas de Ana de menos de 20 minutos
  2 abajo | las de Beto
  lee | treinta y uno menos dieciséis, quince puntos.
figura: kolmogorov
confunde:
  - [dos-medias, "Dos encuestadores pueden tener el mismo promedio de duración, y uno hacer entrevistas de 10 y de 50 minutos. La prueba t no lo ve."]
  - [ajuste-distribucion, "Allí se compara una muestra con una curva teórica. Aquí, dos muestras entre sí."]
---
## La idea
Se dibuja, para cada grupo, qué porcentaje queda por debajo de cada valor. Son dos escaleras que suben de 0 a 100 %. **Si los grupos vienen de la misma población, las escaleras van casi pegadas.** La prueba busca el lugar donde más se separan. Esa distancia es $D$.

**Qué ve:** promedios distintos, dispersión distinta, dos montañas en lugar de una. Cualquier cosa.

**Qué cuesta:** por buscar cualquier cosa, necesita más casos que una prueba dirigida. Ve mejor las diferencias del centro que las de los extremos.

**El corte** con muestras grandes, al 5 %:
:::anota
$$1.36\sqrt{\n{1}{\frac{n_1+n_2}{n_1n_2}}}$$
1 abajo | baja al crecer las dos muestras
:::

## Un ejemplo resuelto
Dos encuestadores hicieron 200 entrevistas cada uno, con el mismo promedio de 30 minutos. Son datos inventados:

| Duró menos de | 10 min | 20 min | 30 min | 40 min | 50 min |
|:--|--:|--:|--:|--:|--:|
| Ana | 16 % | 31 % | 50 % | 69 % | 84 % |
| Beto | 2 % | 16 % | 50 % | 84 % | 98 % |
| Diferencia | 14 | 15 | 0 | −15 | −14 |

En esos cinco cortes, la mayor distancia es de 15 puntos. Mirando todos los minutos llega a 16.5. El corte es
:::anota
$$1.36\sqrt{\frac{400}{40\,000}}=\n{1}{0.136}$$
1 arriba | 13.6 puntos
:::
Pasa del corte: las duraciones no se reparten igual. **Ana tiene muchas entrevistas muy cortas y muchas muy largas.** Se revisan las de menos de 10 minutos. La prueba t no habría dicho nada.

## Problemas
### Mayor distancia
Hasta 1000 soles está el 42 % de un grupo y el 35 % del otro. Hasta 2000, el 70 y el 58 %. Hasta 3000, el 88 y el 85 %. ¿Cuántos puntos vale $D$ en esos cortes?
:::respuesta 12 0.05 puntos
Correcto.
:::
:::si 7
Esa es la distancia hasta 1000 soles. Hay una mayor.
:::
:::si 22
Las distancias no se suman. Se toma la mayor.
:::
:::pista
Resta en los tres cortes.
:::
:::solución
Las distancias son 7, 12 y 3.
:::
### Corte con otras muestras
Dos grupos tienen 100 personas cada uno. ¿Cuánto vale el corte al 5 %? Responde como proporción.
:::respuesta 0.192 0.002
Correcto.
:::
:::si 0.136
Ese es el de dos grupos de 200.
:::
:::si 0.027
Falta la raíz: $1.36\cdot0.02$.
:::
:::pista
$200/10\,000=0.02$.
:::
:::solución
$1.36\cdot\sqrt{0.02}=0.192$.
:::
### Promedio estimado
Se quiere saber si los gastos siguen una campana. Se calcula el promedio y la desviación de los mismos datos, y se comparan con esa campana usando la tabla común de la prueba. ¿Qué pasa?
:::opciones
- Casi nunca rechaza, porque la campana se ajustó a los datos :: Correcto. Hace falta la versión de Lilliefors.
- Rechaza demasiado :: Es al revés: la campana ajustada queda más cerca que la verdadera.
- Nada, es el uso normal :: La tabla común supone que la curva se conocía de antes.
:::
:::pista
¿La curva estaba fija antes de ver los datos?
:::
:::solución
Lilliefors rehízo los cortes para ese caso. Aun así, un gráfico dice más: [[ajuste-distribucion]].
:::

## Cuándo no vale
- **Con pocas opciones, como una escala de 1 a 5,** los cortes comunes son demasiado exigentes. Se usa [[mann-whitney]] o [[ji]].
- **Si la pregunta es por el promedio,** la prueba t encuentra diferencias con menos casos.
- **Con miles de casos** cualquier diferencia minúscula sale significativa. Se informa $D$ en puntos.
- **Con pesos o conglomerados** los cortes no valen.

## En R
```r
ana  <- qnorm(ppoints(200), 30, 20); beto <- qnorm(ppoints(200), 30, 10)
c(mean(ana), mean(beto))                      # 30 y 30
c(mean(ana < 20), mean(beto < 20))            # 0.31 y 0.16
ks.test(ana, beto)                            # D = 0.165, p = 0.009
```

## Para el informe
"Los dos encuestadores tienen la misma duración promedio, 30 minutos, pero la reparten distinto (Kolmogorov-Smirnov, D = 0.165, p = 0.009). Se revisaron las entrevistas de menos de 10 minutos."

## Dónde leerlo
El manual del <a href="https://itl.nist.gov/div898/handbook/eda/section3/eda35g.htm" target="_blank" rel="noreferrer">NIST</a> explica la prueba con una muestra y enumera sus límites. En inglés.
