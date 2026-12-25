---
en: network meta-analysis
simbolos: []
alias: [metaanálisis en red, network meta-analysis, comparar muchos programas, ordenar programas por efecto, ranking de programas, evidencia directa e indirecta]
preguntas: ["Hay seis programas y casi ningún estudio los compara entre sí. ¿Cuál elijo?", "¿Puedo fiarme de un ranking de programas?"]
respuesta: "Une en una sola cuenta los estudios que comparan directamente dos programas y los que los comparan a través de un tercero. Si los dos caminos discrepan, no se combinan."
confunde:
  - [comparacion-indirecta, "Es la pieza con la que se arma la red: un solo camino a través de un comparador común."]
  - [metaanalisis, "Allí todos los estudios comparan lo mismo. Aquí comparan parejas distintas."]
---
## La idea
Se dibuja cada programa como un punto y cada comparación estudiada como una línea. Entre dos puntos puede haber **un camino directo,** un estudio que los comparó, y **caminos indirectos,** que pasan por otros.

**Los caminos se promedian con sus pesos,** uno entre su varianza, igual que los estudios de un metaanálisis. Así la comparación entre A y B gana precisión con estudios donde A y B nunca se encontraron.

**Antes hay que ver si coinciden.** Se resta lo directo menos lo indirecto y se divide entre su error. Si están lejos, algo cambia entre los estudios y el promedio no representa a ninguno.

**El ranking es lo que más se cita y lo menos seguro.** Los programas se ordenan por su efecto aunque las diferencias sean mínimas. El primero de la lista puede tener un estudio chico con mucha suerte.

| Se informa | Para qué |
|:--|:--|
| El dibujo de la red | Ver qué comparaciones tienen estudios y cuáles no |
| Los efectos con su intervalo | Saber si la diferencia entre el primero y el segundo es real |
| La diferencia entre lo directo y lo indirecto | Saber si se podían juntar |

## Un ejemplo resuelto
Tutorías contra becas, con datos inventados.

| Camino | Diferencia | Error estándar | Peso |
|:--|--:|--:|--:|
| Directo, un estudio | 4 | 6 | 0.0278 |
| Indirecto, por "ningún programa" | 10 | 8 | 0.0156 |

**¿Coinciden?** La diferencia entre caminos es 6 y su error, $\sqrt{36+64}=10$. Está a 0.6 errores: no hay señal de conflicto.
:::anota
$$\frac{4\cdot\n{1}{0.0278}+10\cdot\n{2}{0.0156}}{0.0434}=6.2$$
1 arriba | el directo pesa 64 %
2 abajo | el indirecto, 36 %
:::
El error baja a $1/\sqrt{0.0434}=4.8$. Antes era 6. El intervalo va de −3.2 a 15.6: la red ayudó, y todavía no dice cuál es mejor.

## Problemas
### Error al juntar los caminos
La comparación directa tiene error estándar de 3 y la indirecta, de 4. ¿Cuál es el error al combinarlas?
:::respuesta 2.4 0.01
Correcto.
:::
:::si 5
Ese es el error de la diferencia entre los dos caminos. Al combinarlos, el error baja.
:::
:::pista
Pesos de $1/9$ y $1/16$. El error es uno entre la raíz de la suma.
:::
:::solución
$1/\sqrt{0.1111+0.0625}=2.4$.
:::
### Conflicto entre caminos
El camino directo da 12 puntos con error de 3. El indirecto, 0 con error de 4. ¿A cuántos errores estándar están uno del otro?
:::respuesta 2.4 0.01
Correcto. No se deberían promediar sin saber por qué difieren.
:::
:::si 4
Falta la duda del camino indirecto.
:::
:::pista
El error de la diferencia es $\sqrt{9+16}$.
:::
:::solución
$12/5=2.4$. Hay que buscar qué distingue a los estudios de cada camino: edades, duración, años.
:::
### Lectura de un ranking
En una red de ocho programas, el primero da 0.31 desviaciones (0.02 a 0.60) y el cuarto, 0.27 (0.19 a 0.35). ¿Cuál recomendarías?
:::opciones
- El cuarto parece más seguro: casi el mismo efecto, y mucho mejor medido :: Correcto. También se miran el costo y lo que cada lugar puede aplicar.
- El primero, porque ganó :: La diferencia es 0.04 y su intervalo es enorme. Con otros estudios, el orden cambiaría.
- Ninguno, porque sus intervalos se superponen :: Los dos superan a no hacer nada. Lo que no se sabe es cuál de ellos es mejor.
:::
:::pista
Compara los intervalos, no los puestos.
:::
:::solución
El puesto no dice cuánta es la ventaja ni cuánta la duda.
:::

## Cuándo no vale
- **Si los estudios de cada pareja se hicieron con personas distintas,** el camino indirecto mezcla el programa con la población.
- **Sin caminos cerrados,** no hay forma de comprobar si lo directo y lo indirecto coinciden.
- **Si un programa se define distinto en cada estudio,** no es un punto de la red sino varios.

## En R
```r
d <- c(4, 10); ee <- c(6, 8); w <- 1 / ee^2
round(c(sum(w * d) / sum(w), 1 / sqrt(sum(w))), 1)     # 6.2 y 4.8
diff(d) / sqrt(sum(ee^2))                              # 0.6
# una red completa: paquete netmeta
```

## Para el informe
"Al combinar un estudio directo con la evidencia indirecta, las tutorías quedan 6.2 puntos sobre las becas (IC 95 %: −3.2 a 15.6). Los dos tipos de evidencia no se contradicen, y la diferencia no es concluyente."

## Dónde leerlo
La <a href="https://doing-meta.guide/netwma" target="_blank" rel="noreferrer">guía de Harrer y otros</a> explica la red, la coherencia y la cautela con los rankings. En inglés.
