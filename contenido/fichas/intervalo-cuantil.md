---
en: confidence interval for a percentile
simbolos: []
alias: [margen del percentil 90, percentil con margen, percentile confidence interval]
preguntas: ["¿Qué margen tiene el percentil 90 de espera?", "¿Cuántos datos hacen falta para hablar del 5 % que más espera?"]
respuesta: "Se toman dos datos ordenados cerca del lugar del percentil, elegidos con la binomial. Los percentiles extremos necesitan muchos más datos que la mediana."
confunde:
  - [cuantiles, "Allí se calcula el percentil de los datos que hay. Aquí se dice cuánto podría ser en toda la población."]
  - [intervalo-mediana, "Es el mismo método con probabilidad de un medio. Aquí la moneda está cargada."]
---
## La idea
Un contrato dice: 90 % de las personas debe ser atendida en menos de 30 minutos. Para revisarlo hace falta el percentil 90, **y su margen.**

Cada persona de la muestra cae por debajo del percentil 90 verdadero con probabilidad 0.9. Cuántas caen es una binomial, y de ahí salen los lugares:
:::anota
$$\n{1}{np}\;\pm\;1.96\sqrt{\n{2}{np(1-p)}}$$
1 arriba | lugar que se espera
2 abajo | varianza de ese conteo
:::
Los límites del intervalo son **los datos que ocupan esos lugares.** No hace falta suponer una forma.

**En los extremos faltan datos.** Con 20 personas, la que más esperó queda por debajo del percentil 90 con probabilidad $0.9^{20}=12\,\%$. Ni el máximo garantiza un límite de arriba.

## Un ejemplo resuelto
Se midió la espera de 100 personas elegidas al azar. Para el percentil 90:
:::anota
$$90\pm1.96\sqrt{\n{1}{100\cdot0.9\cdot0.1}}=90\pm\n{2}{5.9}$$
1 abajo | da 9, y su raíz es 3
2 arriba | casi seis lugares
:::
Se toman los lugares 84 y 96. La cuenta exacta con la binomial da 95.6 % de confianza.

Si la persona en el lugar 84 esperó 24 minutos y la del 96 esperó 41, el percentil 90 está **entre 24 y 41 minutos.** El contrato pide 30: con estos datos no se puede decir si se cumple.

**Cantidad mínima.** Para que el dato más alto sirva de límite de arriba con 95 % de confianza:

| Percentil | Datos |
|--:|--:|
| 90 | 29 |
| 95 | 59 |
| 99 | 299 |

## Problemas
### Lugar del límite de abajo
Hay 400 esperas y se quiere el percentil 90. Con la fórmula aproximada, ¿en qué lugar está el límite de abajo? Redondea al entero más cercano.
:::respuesta 348 0.001
Correcto. El de arriba queda cerca del lugar 372.
:::
:::si 354
Restaste una sola desviación, 6. Son 1.96.
:::
:::pista
La raíz de $400\cdot0.09$ es 6.
:::
:::solución
$360-11.8=348.2$.
:::
### Máximo por debajo del percentil
Con 30 datos al azar, ¿cuál es la probabilidad de que el más alto quede por debajo del percentil 95 de la población?
:::respuesta 21.5 0.1 %
Correcto. Uno de cada cinco estudios así ni siquiera vería el percentil 95.
:::
:::si 5
Es la probabilidad de que una sola persona lo pase.
:::
:::pista
Las 30 tienen que caer por debajo.
:::
:::solución
$0.95^{30}=0.215$.
:::
### Lectura de un intervalo
El percentil 90 de espera es 30 minutos, con intervalo de 24 a 41. ¿Qué se puede decir?
:::opciones
- El valor que deja debajo al 90 % de las personas está entre 24 y 41 :: Correcto. Con 95 % de confianza.
- El 90 % de las personas espera entre 24 y 41 :: El intervalo es para un límite. No es donde está la gente.
- Hay 90 % de confianza :: El 90 es el percentil. La confianza es otra cosa.
:::
:::pista
¿Qué se está estimando?
:::
:::solución
Hay dos porcentajes en juego y conviene escribir los dos en el informe.
:::

## Cuándo no vale
- **Muestras por grupos.** Si se midieron 10 locales con 10 personas cada uno, las esperas de un local se parecen y el intervalo sale angosto. Se usa un método del diseño, como [[replicas]].
- **Percentiles muy extremos con pocos datos.** Hace falta suponer una forma para la cola, y decirlo: [[cola-larga]].
- **Se quiere un rango que contenga a casi toda la gente.** Eso es [[rango-casi-todos]].

## En R
```r
n <- 100; p <- 0.9
j <- qbinom(c(0.025, 0.975), n, p) + c(0, 1); j        # lugares 84 y 96
round(sum(dbinom(j[1]:(j[2] - 1), n, p)), 3)           # 0.956
ceiling(log(0.05) / log(c(0.90, 0.95, 0.99)))          # 29, 59 y 299
round(0.95^30, 3)                                      # 0.215
```

## Para el informe
"El 90 % de las personas esperó menos de 30 minutos (intervalo de 95 % de confianza para ese límite: 24 a 41). Con 100 mediciones no es posible afirmar que se cumple la meta de 30."

## Dónde leerlo
Un <a href="https://www.afit.edu/STAT/statcoe_files/Confidence Intervals for the Median and other Percentiles.pdf" target="_blank" rel="noreferrer">informe del instituto tecnológico AFIT</a> muestra por qué con 20 datos el percentil 95 no llega a una confianza razonable. En inglés.
