---
en: cluster sampling
simbolos: [C, c, B, b, UPM, PSU]
alias: [conglomerado, muestreo por conglomerados, cluster, clusters, muestreo por grupos, unidad primaria de muestreo, primary sampling unit, por manzanas, por aulas, segmento]
preguntas: ["¿Cuánto cambia el error si encuesto manzanas enteras?", "¿Conviene ir a pocas manzanas con muchas entrevistas?"]
respuesta: "Sorteas grupos y encuestas dentro de los que salieron. Es más barato de recorrer y casi siempre menos preciso, porque los vecinos se parecen."
formula: |
  $$\n{1}{V(\bar y_{\text{cong}})}=\n{2}{\Bigl(1-\frac cC\Bigr)}\frac{\n{3}{S_b^2}}{\n{4}{c}}$$
  1 abajo | cuánto se mueve el promedio de un sorteo a otro
  2 arriba | se achica si visitas casi todas las manzanas
  3 arriba | qué tan distintas son las manzanas entre sí
  4 abajo | cuántas manzanas visitas, no cuántos hogares
  lee | la varianza entre manzanas, dividida entre las visitadas y multiplicada por la parte que faltó visitar.
figura: conglomerados
confunde:
  - [estratos, "**\"Cien hogares de cuatro manzanas son cien datos independientes.\"** Es falso. Los vecinos se parecen, y lo que más cuenta es qué manzanas tocaron. En los estratos visitas todos los grupos. Aquí, algunos."]
---
## La idea
Sorteas $c$ manzanas entre las $C$ que hay y encuestas a los $B$ hogares de cada una. Si todas miden lo mismo, el promedio de tu muestra es el promedio de los promedios de manzana.

Para calcular el error, **trabaja con manzanas en lugar de hogares.** Tienes una muestra simple de $c$ números, uno por manzana. La fórmula del [[error-estandar|error estándar]] vale sin cambios, con la varianza entre manzanas:
:::anota
$$S_b^2=\n{1}{\frac1{C-1}}\n{2}{\sum_{g=1}^C}(\n{3}{\bar y_{\mathcal Ug}}-\n{4}{\bar y_{\mathcal U}})^2$$
1 abajo | al final repartes entre las manzanas menos una
2 arriba | recorre las manzanas, de la 1 a la última
3 abajo | el promedio de la manzana $g$
4 arriba | el de toda la ciudad
lee | la varianza de un promedio, donde cada dato es el promedio de una manzana entera.
:::
Para calcular este error, cien hogares en 4 manzanas son cuatro datos: un promedio por manzana.
:::anota
$$V(\bar y_{\text{cong}})=\Bigl(1-\frac{4}{36}\Bigr)\frac{S_b^2}{\n{1}{4}}$$
1 abajo | si fueran cien hogares independientes, aquí iría un 100
:::

**Estratos y conglomerados.** Si las manzanas son parejas por dentro y distintas entre sí, son excelentes estratos y malos conglomerados. Lo ideal para un conglomerado es lo contrario: que cada uno sea una ciudad en miniatura.

## Un ejemplo resuelto
En la Ciudad hay 36 manzanas de 25 hogares, con vecinos muy parecidos.

| Uso de las manzanas | Hogares | Error estándar |
|---|---|---|
| Como estratos: 3 hogares en cada una | 108 | 0.39 |
| Sin mirarlas: muestra simple | 108 | 0.81 |
| Como conglomerados: 4 completas | 100 | 3.80 |

La última sale así:
:::anota
$$\sqrt{\n{1}{\Bigl(1-\frac4{36}\Bigr)}\cdot\frac{\n{2}{64.87}}{\n{3}{4}}}=\n{4}{3.80}$$
1 abajo | no viste 32 de las 36
2 arriba | $S_b^2$: qué tan distintas son las manzanas
3 abajo | las que visitaste
4 arriba | soles de error
:::

## Problemas
### Error estándar con seis colegios
De 60 colegios del mismo tamaño sorteas 6 y encuestas a todos sus alumnos. La varianza entre los promedios de colegio es 90. ¿Cuál es el error estándar del promedio?
:::respuesta 3.674 0.02
Correcto.
:::
:::si 3.873 finita
Falta la corrección por población finita: visitaste 6 de 60.
:::
:::si 13.5 sin-raiz
Falta la raíz.
:::
:::pista
$(1-\tfrac6{60})\cdot\tfrac{90}6$.
:::
:::gemelo gemelo-conglomerados
:::
:::solución
:::anota
$$\sqrt{\n{1}{\Bigl(1-\frac6{60}\Bigr)}\cdot\frac{\n{2}{90}}{\n{3}{6}}}=\sqrt{0.9\cdot15}\approx3.67$$
1 abajo | te faltó visitar a 54 de 60
2 arriba | la varianza entre colegios
3 abajo | colegios, no alumnos
:::
:::
### Reparto de 600 entrevistas
Puedes hacer 600 entrevistas. ¿Qué plan da menos error, si los vecinos se parecen?
:::opciones
- 60 manzanas con 10 entrevistas en cada una :: Correcto. Son 60 datos casi independientes.
- 20 manzanas con 30 entrevistas en cada una :: Los vecinos repiten información. Tienes solo 20 lugares distintos.
- Da igual, son 600 entrevistas en los dos casos :: Eso valdría si los vecinos no se parecieran nada.
:::
:::pista
¿Qué número divide a la varianza entre manzanas?
:::
:::solución
La primera. Cuesta más pasajes, y ese equilibrio está en [[cuantos-manzana|entrevistas por manzana]].
:::

## Cuándo no vale
- **Si los grupos tienen tamaños distintos,** el promedio es una [[razon|razón]].
- **Si no encuestas a todos los del grupo,** se agrega el error de la segunda etapa: [[dos-etapas|dos etapas]].
- **La fórmula simple con tus cien hogares** da un error mucho menor que el real. En la Ciudad, el intervalo "del 95 %" hecho así contiene el valor real unas 31 de cada 100 veces.
- **Si no hay lista de las viviendas de cada manzana,** se hace primero: [[segmentos|listado y segmentos]].

:::anota
$$\frac{s^2}{\n{1}{100}}\quad\text{en vez de}\quad\frac{s_b^2}{\n{2}{4}}$$
1 abajo | lo que hace un programa si no le dices nada
2 abajo | lo que sorteaste
:::

## En R
```r
library(survey)
# el conglomerado es lo primero que se sorteó
d <- svydesign(ids = ~manzana, weights = ~peso, data = base)
svymean(~gasto, d)
```

## Para el informe
:::anota
"Muestreo por conglomerados: se sortearon {1:60 manzanas} y se entrevistó a {2:10 hogares en cada una}."
1 arriba | de este número depende el error
2 abajo | son 600 entrevistas, pero no 600 datos independientes
:::

## Dónde leerlo
@lohr(5.1) y @lohr(5.2), donde los conglomerados son del mismo tamaño y se encuestan completos.
