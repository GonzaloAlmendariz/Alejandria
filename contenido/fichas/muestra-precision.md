---
en: accuracy in parameter estimation, precision-based sample size
simbolos: []
alias: [muestra para una precisión, accuracy in parameter estimation, AIPE, ancho del intervalo, planificar por precisión, margen de una diferencia]
preguntas: ["No quiero solo saber si hay efecto, quiero saber de cuánto. ¿Cuánta muestra?", "¿Por qué el intervalo salió tan ancho si el poder era 80 %?"]
respuesta: "Con 80 % de poder, el margen es siete décimos del efecto. Para saber de cuánto es el efecto se fija el margen y se calcula la muestra desde ahí."
formula: |
  $$\frac{\n{1}{1.96}}{\n{2}{2.8}}=\n{3}{0.7}$$
  1 arriba | errores estándar en el margen
  2 abajo | errores estándar en el efecto
  3 abajo | el margen, como parte del efecto
  lee | uno punto noventa y seis entre dos punto ocho es cero punto siete.
figura: muestra-precision
confunde:
  - [emd, "El efecto mínimo detectable fija qué se puede distinguir de cero. Aquí se fija con qué precisión se conocerá."]
  - [cuanta-gente, "Es la misma idea para un porcentaje. Aquí se compara a dos grupos."]
---
## La idea
Hay dos maneras de decidir una muestra, y contestan preguntas distintas:
- **Por poder:** que el efecto se distinga de cero.
- **Por precisión:** que el intervalo sea angosto.

Un estudio con 80 % de poder para un efecto de 10 puntos tiene un margen de 7. Si sale 10, el intervalo va de 3 a 17. **Se sabe que hay efecto y no se sabe si es chico o enorme.** Para un análisis de costos eso no alcanza.

:::anota
$$n_{\text{por grupo}}=2\Bigl(\frac{1.96\,\n{1}{\sigma}}{\n{2}{w}}\Bigr)^2$$
1 arriba | desviación del resultado
2 abajo | el margen que se quiere
:::

## Un ejemplo resuelto
Se espera un efecto de 0.20 desviaciones:

| Meta | Por grupo | Margen | Si sale 0.20 |
|:--|--:|--:|:--|
| Distinguirlo de cero, 80 % de poder | 392 | 0.14 | 0.06 a 0.34 |
| Margen de 0.10 | 768 | 0.10 | 0.10 a 0.30 |
| Margen de 0.05 | 3073 | 0.05 | 0.15 a 0.25 |

:::anota
$$2\Bigl(\frac{1.96}{\n{1}{0.10}}\Bigr)^2=\n{2}{768}$$
1 abajo | el margen buscado, en desviaciones
2 abajo | casi el doble que por poder
:::

**Cada mitad de margen cuesta cuatro veces más.** Conviene preguntar qué decisión cambia con ese detalle.

## Problemas
### Margen de un estudio común
Un estudio se planeó para detectar 10 puntos con 80 % de poder. ¿Cuál es su margen de 95 %?
:::respuesta 7 0.1 puntos
Correcto.
:::
:::si 10
Ese es el efecto que detecta.
:::
:::si 3.57
Ese es el error estándar. Falta multiplicar por 1.96.
:::
:::pista
$0.7\cdot10$.
:::
:::solución
El error estándar es $10/2.8=3.57$. El margen, $1.96\cdot3.57=7$.
:::
### De 6 puntos a 2
Un estudio tuvo un margen de 6 puntos. ¿Por cuánto se multiplica la muestra para que sea de 2?
:::respuesta 9 0
Correcto.
:::
:::si 3
El margen baja con la raíz de la muestra.
:::
:::pista
$(6/2)^2$.
:::
:::solución
Nueve veces. Por eso a veces conviene combinar varios estudios antes que hacer uno enorme.
:::
### Para decidir si se amplía
Un programa se amplía si sube el ingreso por lo menos 50 soles. Se espera un efecto de 80. ¿Cómo se fija la muestra?
:::opciones
- Con un margen menor de 30, para distinguir 80 de 50 :: Correcto. La pregunta no es si el efecto es mayor que cero.
- Con poder para distinguir 80 de cero :: El margen sería de 56, y el intervalo iría de 24 a 136. No decide nada.
- Con poder para distinguir 50 de cero :: Detecta que hay efecto, no que supere los 50.
:::
:::pista
¿Contra qué número se compara el efecto?
:::
:::solución
Se trata a 50 como el nuevo cero. Con un margen de 21 ($0.7\cdot30$) hay 80 % de poder para mostrar que supera 50, si de verdad es 80.
:::

## Cuándo no vale
- **El margen también varía.** Se calculó con una desviación supuesta. En estudios chicos, la mitad de las veces sale más ancho. Se agrega un margen de prudencia: [[desviacion-piloto]].
- **Si solo se necesita un sí o no,** como descartar un daño, la cuenta por poder basta.
- **Con aulas o pueblos** se multiplica por el efecto de diseño.

## En R
```r
z <- qnorm(0.975)
ceiling(2 * (z / c(0.10, 0.05))^2)                 # 769 y 3074, hacia arriba
round(2 * (z + qnorm(0.80))^2 / 0.20^2)            # 392
round(z * sqrt(2 / c(392, 768, 3073)), 2)          # 0.14 0.10 0.05
```

## Para el informe
"La muestra de 768 personas por grupo se calculó para estimar el efecto con un margen de 0.10 desviaciones, y no solo para distinguirlo de cero."

## Dónde leerlo
La universidad de California en Los Ángeles compara <a href="https://stats.oarc.ucla.edu/stata/dae/accuracy-in-parameter-estimation/" target="_blank" rel="noreferrer">la muestra por poder y por precisión en un mismo ejemplo</a>. En inglés.
