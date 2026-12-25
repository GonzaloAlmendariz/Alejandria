---
en: origin-destination matrix
simbolos: []
alias: [matriz origen destino, encuesta origen destino, zonas de tránsito, línea de pantalla, línea cortina, plan de transporte, origin-destination survey, screenline]
preguntas: ["¿De dónde a dónde se mueve la gente?", "¿Cómo compruebo una encuesta de viajes con un conteo?"]
respuesta: "Es una tabla con los viajes de cada zona a cada otra. Sale de una encuesta a hogares y se comprueba contando a los que cruzan una línea."
formula: |
  $$f=\frac{\n{1}{\text{cruces contados}}}{\n{2}{\text{cruces según la encuesta}}}$$
  1 arriba | en los puentes, con contadores
  2 abajo | los que cruzan en la tabla ya expandida
  lee | por cuánto hay que multiplicar la encuesta para llegar a lo que se vio pasar.
figura: origen-destino
confunde:
  - [viajes-dia, "**\"Con 1.5 viajes por persona ya sé cuántos buses pongo.\"** Es falso: falta saber de dónde a dónde van. La otra ficha cuenta viajes por persona. Aquí se reparten entre zonas."]
---
## La idea
Para trazar una línea de metro no basta con saber que la gente viaja mucho. Hay que saber **de qué zona a qué zona.** Se divide la ciudad en zonas y se arma una tabla: las filas son los orígenes y las columnas, los destinos.

**Sale de una encuesta a hogares.** Cada persona cuenta sus viajes de un día. Se multiplica por el factor de expansión de su zona.

**El problema es el tamaño.** Con 100 zonas hay 10 000 casillas. Con 30 000 viajes en la encuesta tocan 3 por casilla. Casi todas las casillas sueltas son puro azar. Se leen filas, columnas y grupos de zonas.

**La comprobación es lo mejor de este método.** Se elige una línea que se cruza por pocos lados, como un río. Se cuentan los vehículos en los puentes. Se compara con los cruces que dice la encuesta.

**En Lima se hizo así hacia 2004,** con el Rímac. La encuesta a hogares, ya expandida, tuvo que multiplicarse por 2.63 para los buses, por 2.21 para los autos y por 1.03 para los microbuses. En cambio, para mototaxis el factor fue 0.39. **Una encuesta a hogares se queda corta con muchos viajes,** y además no ve los de quien vive fuera ni los de reparto.

## Un ejemplo resuelto
Son datos inventados, en miles de viajes al día. Un río separa el Norte del Centro y del Sur.

| De, a | Norte | Centro | Sur |
|:--|--:|--:|--:|
| Norte | 50 | 30 | 10 |
| Centro | 28 | 40 | 25 |
| Sur | 12 | 25 | 60 |

Cruzan el río los que salen del Norte hacia los otros dos, y al revés:
:::anota
$$\n{1}{30+10}+\n{2}{28+12}=80\qquad f=\frac{\n{3}{100}}{80}=1.25$$
1 abajo | salen del Norte
2 arriba | van al Norte
3 arriba | contados en los puentes
:::
**A la encuesta le falta la quinta parte de los cruces.** Se corrige con 1.25, y se dice que se hizo.

## Problemas
### Factor de la línea
La encuesta dice que 60 mil viajes cruzan un río al día. En los puentes se cuentan 90 mil. ¿Cuál es el factor?
:::respuesta 1.5
Correcto.
:::
:::si 0.67
Está al revés: eso achicaría más la encuesta.
:::
:::si 30
Esa es la diferencia, en miles. Se pide un cociente.
:::
:::pista
Contados entre encuestados.
:::
:::solución
$$\frac{90}{60}=1.5$$
:::
### Viajes por casilla
Una ciudad se divide en 60 zonas. La encuesta recogió 18 000 viajes. ¿Cuántos viajes tocan, en promedio, por casilla de la tabla?
:::respuesta 5
Correcto. Con 5 viajes no se puede decir casi nada de una casilla.
:::
:::si 300
Dividiste entre las zonas. La tabla tiene 60 filas y 60 columnas.
:::
:::si 150
Dividiste entre 120. Las casillas se multiplican, no se suman.
:::
:::pista
$60\cdot60=3600$ casillas.
:::
:::solución
$$\frac{18\,000}{3600}=5$$
:::
### Conteo mayor que la encuesta
En los puentes se cuenta un 40 % más de autos que en la encuesta. ¿Qué explica una parte sin que nadie haya olvidado viajes?
:::opciones
- Autos de gente que vive fuera de la ciudad, taxis vacíos y repartos :: Correcto. Cruzan el puente y no están en ningún hogar de la muestra.
- Que la gente miente sobre sus viajes :: Eso sería un olvido o un error de la encuesta.
- Que el río está mal elegido :: Un río sirve justo porque se cruza por pocos sitios.
:::
:::pista
¿Quién pasa por el puente y no vive en la ciudad?
:::
:::solución
La primera. Por eso conviene contar personas, separar taxis y encuestar también en las entradas de la ciudad.
:::

## Cuándo no vale
- **Una casilla suelta.** Se juntan zonas hasta tener viajes suficientes.
- **Un solo factor para toda la tabla.** Los viajes que no cruzan el río pueden tener otro error. Los cortos se olvidan más.
- **La ciudad cambió.** Una encuesta de hace diez años no conoce el centro comercial nuevo.
- **Para saber qué pasará con el metro.** La tabla describe el día de la encuesta. La gente cambia de ruta cuando aparece una línea.

## En R
```r
M <- matrix(c(50, 28, 12, 30, 40, 25, 10, 25, 60), 3, dimnames = list(c("N", "C", "S"), c("N", "C", "S")))
cruza <- sum(M["N", c("C", "S")]) + sum(M[c("C", "S"), "N"]); c(cruza = cruza, f = 100 / cruza)   # 80.00 1.25
c(90 / 60, 18000 / 60^2)                                                                        # 1.5 5.0
```

## Para el informe
:::anota
"La matriz se comprobó con {1:un conteo en los cinco puentes}. {2:Los viajes en bus se ajustaron por 1.25}. {3:Los resultados se dan para grupos de zonas, no por casilla}."
1 arriba | la línea que se usó
2 abajo | cuánto se corrigió
3 abajo | hasta dónde llega la muestra
:::

## Dónde leerlo
- <a href="https://openjicareport.jica.go.jp/pdf/11798261_03.pdf" target="_blank" rel="noreferrer">JICA, plan de transporte de Lima y Callao</a>, abierto y en español. La encuesta, la línea del Rímac y sus factores.
