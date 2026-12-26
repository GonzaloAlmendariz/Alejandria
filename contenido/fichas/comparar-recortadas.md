---
en: Yuen's test, winsorized variance
simbolos: []
alias: [prueba de Yuen, Yuen, varianza winsorizada, winsorizar, winsorized variance, comparación de medias recortadas]
preguntas: ["¿Cómo comparo dos grupos con valores extremos sin borrar a nadie?", "¿Qué margen tiene una media recortada?"]
respuesta: "Se restan las medias recortadas. El margen usa una varianza donde los extremos no se borran: se cambian por el valor más cercano que quedó."
confunde:
  - [dos-medias, "La prueba común usa todos los datos y sus varianzas. Un valor extremo ensancha tanto el margen que no se ve nada."]
  - [diferencia-tipica, "Allí se comparan parejas de personas. Aquí, dos promedios del centro."]
---
## La idea
Después de recortar, da la tentación de aplicar la fórmula común a lo que quedó. **Sale un margen demasiado angosto,** porque lo que quedó se eligió por estar en el centro.

La forma correcta tiene dos pasos. Primero, los extremos se llevan al borde del recorte en vez de quitarse. Eso se llama **winsorizar.** La desviación de esa lista es $s_w$. Después:
:::anota
$$\text{EE}(\bar y_\alpha)=\frac{\n{1}{s_w}}{\n{2}{(1-2\alpha)}\sqrt n}$$
1 arriba | desviación con extremos acercados
2 abajo | parte que quedó
:::
Para comparar dos grupos se restan las medias recortadas y se combinan los dos errores, como en Welch. Es la **prueba de Yuen.** Ella usa una versión de este error que corrige por la cantidad de datos, y con pocos sale un poco mayor.

## Un ejemplo resuelto
Gasto semanal de diez hogares en cada zona, en soles. Datos inventados.

- Zona A: 40, 45, 50, 52, 55, 58, 60, 65, 70 y **405.**
- Zona B: 52, 58, 61, 66, 68, 72, 75, 79, 88 y 96.

Con 20 % por lado, la zona A winsorizada es 50, 50, 50, 52, 55, 58, 60, 65, 65 y 65. Su desviación es 6.48:
:::anota
$$\frac{\n{1}{6.48}}{\n{2}{0.6}\cdot\sqrt{10}}=3.42$$
1 arriba | con todo el 405, sería 111
2 abajo | $1-2\cdot0.2$
:::

La corrección de Yuen lo lleva a $\sqrt{9\cdot6.48^2/(6\cdot5)}=3.55$: quedaron 6 datos de 10, y el 9 y el 5 son uno menos que cada cantidad. Con ese error se hizo la tabla.

| | A | B | B menos A | Valor p |
|:--|--:|--:|--:|--:|
| Medias | 90 | 71.5 | $-18.5$ | 0.61 |
| Recortadas | 56.7 | 70.2 | 13.5 | 0.035 |

**Cambia hasta el signo.** Con las medias, la zona A gasta más y no se puede asegurar nada. Con las recortadas, el hogar típico de B gasta 13.5 soles más, con intervalo de 1.2 a 25.8.

¿Cuál se informa? Depende de la pregunta. Para el hogar típico, la segunda. Para el gasto total de la zona, la primera, después de revisar el 405.

## Problemas
### Error de una media recortada
En 25 datos con 20 % por lado, la desviación winsorizada es 12. ¿Cuál es el error estándar de la media recortada, sin la corrección de Yuen?
:::respuesta 4 0.001
Correcto.
:::
:::si 2.4
Falta dividir entre 0.6, la parte que quedó.
:::
:::pista
$12/(0.6\cdot5)$.
:::
:::solución
$12/3=4$.
:::
### Lista winsorizada
Los datos 2, 5, 6, 7 y 30 se winsorizan al 20 % por lado. ¿Cuánto suman ahora?
:::respuesta 30 0.001
Correcto.
:::
:::si 18
Quitaste los extremos. Aquí se reemplazan.
:::
:::si 50
Es la suma original.
:::
:::pista
El 2 pasa a ser 5 y el 30 pasa a ser 7.
:::
:::solución
$5+5+6+7+7=30$.
:::
### Elección después de ver
Un informe probó la prueba común y tres recortes. Presenta el recorte de 15 % porque fue el único con valor p menor que 0.05. ¿Qué le falta?
:::opciones
- Decir que se hicieron cuatro pruebas y mostrar las cuatro :: Correcto. Elegir el recorte por el valor p infla los hallazgos falsos.
- Nada, 15 % es un recorte válido :: Lo sería si se hubiera decidido antes.
- Usar una muestra más grande :: El problema es cómo se eligió.
:::
:::pista
¿Cuándo se decidió el recorte?
:::
:::solución
Se fija 20 % en el plan. Los otros van en el anexo. Cada intento adicional cuenta como una prueba más: [[muchas]].
:::

## Cuándo no vale
- **Grupos muy chicos.** Con 20 % por lado y 5 datos quedan tres. El margen ya no es confiable.
- **La hipótesis es sobre la media.** Con colas largas, las medias recortadas pueden diferir aunque las medias sean iguales, y al revés.
- **Encuestas con pesos y conglomerados.** Esta fórmula supone datos independientes con el mismo peso.

## En R
```r
a <- c(40, 45, 50, 52, 55, 58, 60, 65, 70, 405)
b <- c(52, 58, 61, 66, 68, 72, 75, 79, 88, 96)
partes <- function(x, r = 0.2) {
  n <- length(x); k <- floor(r * n); o <- sort(x); h <- n - 2 * k
  w <- pmin(pmax(x, o[k + 1]), o[n - k])
  c(media = mean(x, trim = r), d = (n - 1) * var(w) / (h * (h - 1)), h = h)
}
A <- partes(a); B <- partes(b)
round(sqrt(unname(A["d"])), 2)                     # 3.55, el error de A
dif <- unname(B["media"] - A["media"]); ee <- unname(sqrt(A["d"] + B["d"]))
gl <- unname((A["d"] + B["d"])^2 / (A["d"]^2 / (A["h"] - 1) + B["d"]^2 / (B["h"] - 1)))
round(c(dif, ee, 2 * pt(-abs(dif / ee), gl)), 3)   # 13.5, 5.516 y 0.035
round(dif + c(-1, 1) * qt(0.975, gl) * ee, 1)      # 1.2 y 25.8
round(t.test(b, a)$p.value, 2)                     # 0.61
```

## Para el informe
"El hogar típico de la zona B gasta 13.5 soles más por semana (medias recortadas al 20 %, prueba de Yuen, intervalo de 95 %: 1.2 a 25.8)."

## Dónde leerlo
La <a href="https://mirror.las.iastate.edu/CRAN/web/packages/WRS2/vignettes/WRS2.Rnw" target="_blank" rel="noreferrer">guía del paquete WRS2 de R</a> da la fórmula del error, la prueba de Yuen y ejemplos para más de dos grupos. En inglés.
