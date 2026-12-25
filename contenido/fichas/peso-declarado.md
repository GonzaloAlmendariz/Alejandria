---
en: self-reported height and weight
simbolos: [IMC]
alias: [peso declarado, talla declarada, obesidad en encuestas, índice de masa corporal, IMC, sobrepeso, medir con balanza, self-reported weight, body mass index]
preguntas: ["¿Puedo preguntar el peso en vez de medirlo?", "¿Cómo se calcula la obesidad en una encuesta?"]
respuesta: "La gente se declara más alta y más liviana de lo que es. Con peso y talla preguntados, la obesidad sale menor que con balanza y tallímetro."
formula: |
  $$\text{IMC}=\frac{\n{1}{\text{peso}}}{\n{2}{\text{talla}^2}}$$
  1 arriba | en kilos, se declara de menos
  2 abajo | en metros, se declara de más
  lee | el peso, dividido entre la talla multiplicada por sí misma.
figura: peso-declarado
confunde:
  - [error-total, "**\"Todos se equivocan un poco, así que se compensa.\"** Es falso: casi todos se equivocan hacia el mismo lado. La otra ficha junta todos los errores de una encuesta. Aquí se ve uno que no baja con más gente."]
---
## La idea
Preguntar el peso es gratis. Llevar balanza y tallímetro a cada casa cuesta transporte, práctica y tiempo. **La pregunta barata da un número más bajo, y siempre para el mismo lado.**

**En dos países se hizo de las dos formas:**

| | Preguntado | Medido |
|:--|--:|--:|
| Canadá, 2005, obesidad | 15.2 % | 22.6 % |
| Australia, 2017 y 2018, sobrepeso u obesidad | 57.6 % | 65.8 % |

En Canadá eran las mismas 4567 personas. Se quitaban unos dos kilos y los hombres se ponían un centímetro.

**Un error chico pesa mucho.** La obesidad se cuenta desde un índice de 30, y hay mucha gente cerca de ese número. Con dos kilos menos, varios quedan del otro lado.

**La tendencia también se daña.** En Australia, en diez años, el sobrepeso medido subió 4.9 puntos y el preguntado, 2.4.

**Tres salidas:**
1. Medir a todos.
1. Preguntar a todos y medir a una parte elegida al azar. Con ella se corrige: es un [[dos-fases|muestreo en dos fases]].
1. Solo preguntar, y decirlo en el título del cuadro.

## Un ejemplo resuelto
Son datos inventados. Una persona mide 1.65 metros y pesa 84 kilos. Declara 1.67 y 82.
:::anota
$$\n{1}{\frac{84}{1.65^2}=30.9}\qquad\n{2}{\frac{82}{1.67^2}=29.4}$$
1 abajo | con balanza: obesidad
2 abajo | según lo que dijo: sobrepeso
:::
**Dos kilos y dos centímetros cambiaron el resultado.**

## Problemas
### Índice de masa corporal
Una persona pesa 70 kilos y mide 1.60 metros. ¿Cuál es su índice?
:::respuesta 27.3 0.1
Correcto. Entre 25 y 30 se cuenta como sobrepeso.
:::
:::si 43.8
Dividiste entre la talla. Va su cuadrado.
:::
:::si 112
Multiplicaste. El peso se divide.
:::
:::pista
$1.60\cdot1.60=2.56$.
:::
:::solución
$$70/2.56=27.3$$
:::
### Corrección con una parte medida
A 500 personas se les preguntó y también se les midió. Según lo que dijeron, 110 tenían obesidad. Al medir, 100 de esas 110 la tenían, y también 35 de las otras 390. ¿Qué porcentaje tiene obesidad según la balanza?
:::respuesta 27
Correcto.
:::
:::si 22
Ese es el porcentaje según lo que dijeron.
:::
:::si 29
Contaste a los 110 completos. Diez no la tenían.
:::
:::pista
$100+35$ de 500.
:::
:::solución
$$\frac{135}{500}=27\,\%$$
:::
### Serie de diez años
Una serie preguntó el peso todos los años y la obesidad subió 2 puntos en diez años. ¿Qué se puede decir?
:::opciones
- Que subió según lo declarado, y que lo real pudo subir más :: Correcto. Si cada vez se declara más lejos de la verdad, la serie se aplana.
- Que subió exactamente 2 puntos, porque el error es igual cada año :: Ese supuesto falló en Australia: la medida subió el doble.
- Que no subió, porque la pregunta no sirve :: Sirve para ver cambios grandes. Solo se dice qué mide.
:::
:::pista
¿El error es del mismo tamaño todos los años?
:::
:::solución
La primera. El error crece con el peso: quienes pesan más se quitan más.
:::

## Cuándo no vale
- **Niños y embarazadas.** Los límites de 25 y 30 son para adultos. En niños se compara con otros de su edad: [[talla-edad|talla para la edad]].
- **Copiar la corrección de otro país.** Cuánto se quita la gente cambia con el lugar, la edad y quién pregunta.
- **Medir mal.** Con zapatos, ropa gruesa o piso inclinado, la balanza también se equivoca. Se practica antes y se repite una parte.
- **Hablar de una persona.** El índice no distingue músculo de grasa. Sirve para poblaciones.

## En R
```r
imc <- function(peso, talla) peso / talla^2
round(c(imc(84, 1.65), imc(82, 1.67), imc(70, 1.60)), 1)      # 30.9 29.4 27.3
100 * (100 + 35) / 500                                        # 27
```

## Para el informe
:::anota
"El 22 % de los adultos tiene obesidad {1:según el peso y la talla que declaró}. {2:En la parte de la muestra que se midió, el porcentaje fue 27 %}."
1 abajo | en la frase, no en una nota al pie
2 abajo | cuánto falta
:::

## Dónde leerlo
- <a href="https://www150.statcan.gc.ca/pub/82-003-x/2008002/article/10569-eng.htm" target="_blank" rel="noreferrer">Estadística de Canadá, obesidad preguntada y medida</a>, abierto. Las mismas personas de las dos formas.
- <a href="https://www.abs.gov.au/articles/self-reported-height-and-weight" target="_blank" rel="noreferrer">Oficina de Estadística de Australia, peso y talla declarados</a>, abierto. Qué pasa con la tendencia.
