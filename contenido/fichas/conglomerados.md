---
en: cluster sampling
simbolos: [C, c, B, b, UPM, PSU]
alias: [conglomerado, muestreo por conglomerados, cluster, clusters, muestreo por grupos, unidad primaria de muestreo, primary sampling unit, por manzanas, por aulas, segmento]
preguntas: ["¿Cuánto cambia el error si encuesto manzanas enteras?", "¿Conviene ir a pocas manzanas con muchas encuestas?"]
respuesta: "Sorteas grupos y encuestas dentro de los que salieron. Es más barato de recorrer y casi siempre menos preciso, porque los vecinos se parecen."
formula: 'V(\bar y_{\text{cong}})=\Bigl(1-\frac cC\Bigr)\frac{S_b^2}c'
figura: conglomerados
confunde:
  - [estratos, "En los estratos visitas todos los grupos. Aquí visitas algunos, y lo que cuenta es cuáles te tocan."]
---
## La idea
Sorteas $c$ manzanas entre las $C$ que hay y encuestas a los $B$ hogares de cada una. Si todas miden lo mismo, el promedio de tu muestra es el promedio de los promedios de manzana.

Ese es el truco para calcular el error: **olvida los hogares y trabaja con manzanas.** Tienes una muestra simple de $c$ números, uno por manzana. La fórmula del capítulo 1 vale tal cual, con la varianza entre manzanas:
$$V(\bar y_{\text{cong}})=\Bigl(1-\frac cC\Bigr)\frac{S_b^2}c,\qquad S_b^2=\frac1{C-1}\sum_{g=1}^C(\bar y_{\mathcal Ug}-\bar y_{\mathcal U})^2$$
Mira qué hay en el denominador: el número de manzanas. Cien hogares en 4 manzanas dan cuatro datos independientes, no cien.

**Las mismas manzanas pueden ayudar o estorbar.** Si son parejas por dentro y distintas entre sí, son excelentes estratos y malos conglomerados. Lo ideal para un conglomerado es lo contrario: que cada uno sea una ciudad en miniatura.

## Un ejemplo resuelto
En la Ciudad hay 36 manzanas de 25 hogares, con vecinos muy parecidos.

| Uso de las manzanas | Hogares | Error estándar |
|---|---|---|
| Como estratos: 3 hogares en cada una | 108 | 0.39 |
| Sin mirarlas: muestra simple | 108 | 0.81 |
| Como conglomerados: 4 completas | 100 | 3.80 |

La última sale de $S_b^2=64.87$: $\sqrt{(1-\tfrac4{36})\cdot64.87/4}=3.80$.

## Problemas
### Seis colegios
De 60 colegios del mismo tamaño sorteas 6 y encuestas a todos sus alumnos. La varianza entre los promedios de colegio es 90. ¿Cuál es el error estándar del promedio?
:::respuesta 3.674 0.02
Correcto.
:::
:::si 3.873
Falta la corrección por población finita: visitaste 6 de 60.
:::
:::si 13.5
Falta la raíz.
:::
:::pista
$(1-\tfrac6{60})\cdot\tfrac{90}6$.
:::
:::solución
$0.9\cdot15=13.5$ y $\sqrt{13.5}\approx3.67$.
:::
### Con el mismo trabajo de campo
Puedes hacer 600 encuestas. ¿Qué plan da menos error, si los vecinos se parecen?
:::opciones
- 60 manzanas con 10 encuestas en cada una :: Correcto. Son 60 datos casi independientes.
- 20 manzanas con 30 encuestas en cada una :: Los vecinos repiten información. Tienes solo 20 lugares distintos.
- Da igual, son 600 encuestas en los dos casos :: Eso valdría si los vecinos no se parecieran nada.
:::
:::pista
¿Qué número divide a la varianza entre manzanas?
:::
:::solución
La primera. Cuesta más pasajes, y ese equilibrio está en [[cuantos-manzana|cuántos por manzana]].
:::

## Cuándo no vale
- **Si los grupos tienen tamaños distintos,** el promedio es una [[razon|razón]].
- **Si no encuestas a todos los del grupo,** se agrega el error de la segunda etapa: [[dos-etapas|dos etapas]].
- **La fórmula simple con tus cien hogares** da un error mucho menor que el real. En la Ciudad, el intervalo "del 95 %" hecho así atrapa el valor real unas 31 de cada 100 veces.

## En R
```r
library(survey)
# el conglomerado es lo primero que se sorteó
d <- svydesign(ids = ~manzana, weights = ~peso, data = base)
svymean(~gasto, d)
```

## Para el informe
"Muestreo por conglomerados: se sortearon 60 manzanas y se entrevistó a 10 hogares en cada una."

## Dónde leerlo
@lohr(5.1) y @lohr(5.2), donde los conglomerados son del mismo tamaño y se encuestan completos.
