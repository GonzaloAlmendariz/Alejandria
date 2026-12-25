---
en: crude mortality rate, retrospective mortality survey
simbolos: []
alias: [mortalidad en una emergencia, tasa bruta de mortalidad, muertes por 10 000 al día, crude mortality rate, encuesta de mortalidad, personas-día, muertes en desplazados]
preguntas: ["¿Muere más gente de lo normal?", "¿Cómo mido la mortalidad sin registros?"]
respuesta: "Se pregunta en una muestra de hogares quién murió desde una fecha. Las muertes se dividen entre las personas y los días, para comparar con lo normal."
formula: |
  $$\text{TBM}=\frac{\n{1}{\text{muertes}}}{\n{2}{\text{personas}\times\text{días}}}\times\n{3}{10\,000}$$
  1 arriba | en los hogares de la muestra
  2 abajo | población media por el período
  3 arriba | por cada diez mil personas, cada día
  lee | las muertes, divididas entre las personas por los días, y llevadas a diez mil personas.
figura: mortalidad-encuesta
confunde:
  - [incidencia, "**\"Murieron 18 de 2500, menos del 1 %, así que no es grave.\"** Es falso si pasó en tres meses. Hay que contar el tiempo. En la otra ficha están las tasas en general. Aquí, la que se usa en emergencias, por día."]
---
## La idea
Después de un desastre o de un desplazamiento no hay registro de muertes. Hace falta saber rápido si la gente está muriendo más de lo normal.

**Se visita una muestra de hogares** y se pregunta quién vivía ahí en una fecha que todos recuerden, como una fiesta. Después, quién sigue, quién se fue, quién llegó, quién nació y quién murió.

**La tasa usa personas y días.** Diez muertes en 1000 personas pueden ser mucho o poco. Depende de si pasaron en un mes o en un año.

**Con qué se compara.** La agencia de la ONU para los refugiados usa como alarma **1 muerte por cada 10 000 personas al día**, o el doble de lo que era normal en ese lugar.

**Cuántos días preguntar.** Un período corto dice lo que pasa ahora, pero trae pocas muertes. Un cálculo publicado, para la misma precisión:

| Período | Hogares |
|:--|--:|
| 1 mes | 8364 |
| 3 meses | 2788 |
| 12 meses | 697 |

## Un ejemplo resuelto
Son datos inventados. En 500 hogares viven 2500 personas. En 90 días murieron 18:
:::anota
$$\frac{\n{1}{18}}{\n{2}{2500\cdot90}}\cdot10\,000=0.80$$
1 arriba | muertes
2 abajo | 225 000 personas-día
:::
**Está por debajo de 1, pero no con seguridad.** El error estándar, con un diseño que aumenta la varianza 1.5 veces, es
$$\frac{\sqrt{1.5\cdot18}}{225\,000}\cdot10\,000=0.23.$$
El intervalo va de 0.35 a 1.25. **La alarma está dentro.**

**¿Y si lo normal es 0.30?** Entonces 0.80 es más del doble, y también es una señal de emergencia.

## Problemas
### Tasa por día
En 1500 personas hubo 12 muertes en 60 días. ¿Cuál es la tasa por 10 000 personas al día?
:::respuesta 1.33 0.01
Correcto. Pasa la alarma.
:::
:::si 80
Falta dividir entre los días.
:::
:::si 0.13
Es la tasa por mil. Aquí se usa por diez mil.
:::
:::pista
$1500\cdot60=90\,000$ personas-día.
:::
:::solución
$$\frac{12}{90\,000}\cdot10\,000=1.33$$
:::
### Población que cambió
Al inicio había 2000 personas y al final, 2200. En 100 días hubo 21 muertes. ¿Cuál es la tasa por 10 000 al día?
:::respuesta 1
Correcto.
:::
:::si 1.05
Usaste solo la población del inicio.
:::
:::si 0.95
Usaste solo la población del final.
:::
:::pista
En promedio hubo 2100 personas.
:::
:::solución
$$\frac{21}{2100\cdot100}\cdot10\,000=1$$
:::
### Hogares que ya no están
En la zona más golpeada hubo familias en las que murieron todos. ¿Qué hace eso con la tasa?
:::opciones
- La baja, porque nadie informa de esas muertes :: Correcto. Se pregunta a los vecinos por las casas vacías y se informa aparte.
- La sube, porque son muchas muertes :: Lo haría si alguien las contara.
- No la cambia, si la muestra es grande :: Más hogares vivos no informan de los que no quedaron.
:::
:::pista
¿Quién contesta por esa familia?
:::
:::solución
La primera. La cifra se presenta como un mínimo.
:::

## Cuándo no vale
- **Se confunden las fechas.** Alguien cuenta una muerte de antes del período, y la tasa sube. Se usa un calendario con hechos locales.
- **Se callan muertes de recién nacidos.** Se pregunta por cada embarazo y nacimiento, uno a uno.
- **Las muertes están juntas.** Si hubo un ataque en un solo barrio, una muestra por zonas puede no tocarlo, o tocarlo de más.
- **Se busca la causa.** Una encuesta corta no la establece.
- **Hace falta un dato para mañana.** La encuesta habla de los meses pasados. Para vigilar cada semana se cuentan entierros o se usan informantes.

**Preguntar por un muerto duele.** Se avisa antes, se deja parar y se lleva el contacto de quien pueda ayudar.

## En R
```r
tbm <- function(m, pers, dias) m / (pers * dias) * 1e4
round(c(tbm(18, 2500, 90), ee = sqrt(1.5 * 18) / 225000 * 1e4), 2)       # 0.80 0.23
round(c(tbm(12, 1500, 60), tbm(21, mean(c(2000, 2200)), 100)), 2)        # 1.33 1.00
```

## Para el informe
:::anota
"Entre la fiesta de la Cruz y la visita, la tasa fue de {1:0.80 muertes por 10 000 personas al día (IC 95 %: 0.35 a 1.25)}. {2:No se descarta que supere el nivel de alarma, que es 1}. {3:No incluye a familias en las que no quedó nadie}."
1 arriba | con sus unidades completas
2 abajo | la conclusión prudente
3 abajo | hacia dónde falla
:::

## Dónde leerlo
- <a href="https://emergency.unhcr.org/node/551" target="_blank" rel="noreferrer">Manual de emergencias de ACNUR</a>, en inglés. Los niveles de alarma.
- <a href="https://emergency.unhcr.org/sites/default/files/2024-01/LSHTM-Mortality-Estimation-Options-oct2018.pdf" target="_blank" rel="noreferrer">Opciones para estimar mortalidad (LSHTM, 2018)</a>, abierto y en inglés. El cuadro de hogares, y otros métodos.
