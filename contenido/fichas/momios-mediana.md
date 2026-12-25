---
en: median odds ratio
simbolos: [RMM]
alias: [razón de momios mediana, median odds ratio, MOR, odds ratio mediano, variación entre grupos en una logística, efecto general de contexto]
preguntas: ["¿Cómo explico la varianza entre escuelas de una regresión logística?", "¿Importa más el hospital o la edad?"]
respuesta: "Compara a dos personas iguales de dos grupos al azar. Dice cuántas veces mayores son, en la mediana, los momios en el grupo de más riesgo."
formula: |
  $$\text{RMM}=\exp\left(\n{1}{0.6745}\cdot\n{2}{\sqrt{2\tau^2}}\right)$$
  1 abajo | la mitad de la curva normal queda dentro
  2 arriba | desviación de la diferencia entre dos grupos
  lee | la razón de momios que se espera entre dos grupos tomados al azar.
figura: momios-mediana
apuesta:
  p: "La razón de momios mediana entre hospitales es 1. ¿Qué significa?"
  o: ["Que da igual el hospital", "Que hay un solo hospital", "Que el riesgo es de 1 %"]
  x: "Uno es lo que sale cuando no hay ninguna diferencia. Mientras mayor es, más importa el grupo."
confunde:
  - [momios-riesgo, "Esa compara a dos grupos que se conocen. Esta resume las comparaciones entre todos los pares de grupos posibles."]
  - [icc, "La correlación intraclase da una proporción. Esta da una razón de momios, que se puede poner al lado de las demás del modelo."]
---
## Notación
Los momios son la probabilidad de que algo ocurra entre la de que no. Un estudio inventado mira si cada hogar trata el agua. Los hogares están en centros poblados, y el modelo es una regresión logística con un nivel propio para cada centro.

- $\tau^2$ | **Varianza entre centros poblados,** en la escala de logaritmos de momios. | $0.5$
- $u_1,\;u_2$ | **Cuánto se apartan dos centros** tomados al azar. |
- $D$ | **Diferencia entre ellos,** sin signo. $D=|u_1-u_2|$. |
- $\text{RMM}$ | **Razón de momios mediana.** | $1.96$
- $b$ | **Coeficiente de una variable del centro.** | $0.41$

### Símbolos de fichas anteriores
- $\Phi$ | **Área a la izquierda** en la curva normal. |

## Definición y supuestos
Se toman dos personas con las mismas características, de dos grupos distintos al azar. Se divide el momio mayor entre el menor. La mediana de ese cociente, sobre todos los pares, es la razón de momios mediana.
:::anota
$$\text{RMM}=\text{mediana}\left(\n{1}{e^{D}}\right)\ge\n{2}{1}$$
1 arriba | la mayor entre la menor
2 abajo | uno si no hay diferencias
:::

1. Los niveles $u$ siguen una curva normal con varianza $\tau^2$.
1. Los grupos son independientes.

## Teorema
### a. Fórmula
$$\text{RMM}=\exp\left(0.6745\sqrt{2\tau^2}\right)$$
### b. Una variable del grupo no lo decide todo
Si una variable del centro poblado sube el logaritmo en $b$, la parte de pares en que gana el que **no** la tiene es
:::anota
$$\Phi\left(-\frac{\n{1}{|b|}}{\n{2}{\sqrt{2\tau^2}}}\right)$$
1 arriba | lo que suma tenerla
2 abajo | todo lo demás que varía
:::

## Demostración
**El plan.** La diferencia entre dos grupos al azar también sigue una curva normal. Se busca el punto que deja la mitad de las diferencias dentro.

### 1. Diferencia entre dos grupos
Los dos niveles son independientes, así que sus varianzas se suman:
:::anota
$$u_1-u_2\sim N(0,\;\n{1}{2\tau^2})$$
1 abajo | una vez por cada grupo
:::
La mitad del área de una normal está a menos de 0.6745 desviaciones del centro. Entonces la mediana de $D$ es $0.6745\sqrt{2\tau^2}$. La exponencial respeta el orden, y la mediana de $e^D$ es la exponencial de la mediana de $D$. **Queda probado (a).**
:::cuenta Agua tratada
$\sqrt{2\cdot0.5}=1$ y $e^{0.6745}=1.96$.
:::
### 2. Pares al revés
Un centro con la variable y otro sin ella se diferencian en $b+u_1-u_2$, que es normal con centro en $b$ y varianza $2\tau^2$. Si $b$ es positivo, gana el que no la tiene cuando esa diferencia es negativa. Se estandariza y sale la fórmula. Con $b$ negativo es lo mismo del otro lado. **Queda probado (b).**
:::cuenta Centros con capacitación
La capacitación tiene razón de momios de 1.5, con $b=0.405$ y $\tau^2=0.5$. En $\Phi(-0.405)=34\,\%$ de los pares, el centro sin capacitación trata más el agua.
:::

## Un ejemplo resuelto
El modelo del agua tratada da:

| Variable | Razón de momios |
|:--|--:|
| La jefa del hogar terminó secundaria | 1.4 |
| Hay capacitación en el centro poblado | 1.5 |
| **Mediana entre centros poblados** | **1.96** |

**Vivir en un lugar o en otro pesa más que las otras dos.** Dos hogares iguales, en centros distintos, tienen momios que se diferencian por casi el doble en la mitad de los pares o más.

La parte de la variación que está entre centros, medida como intraclase, sale con $\pi^2/3=3.29$ en lugar de la varianza de las personas:
:::anota
$$\frac{\n{1}{0.5}}{0.5+\n{2}{3.29}}=13\,\%$$
1 arriba | entre centros
2 abajo | fija en una logística
:::

## Problemas
### Mediana entre hospitales
En una regresión logística, la varianza entre hospitales es 0.32. ¿Cuánto es la razón de momios mediana?
:::respuesta 1.72 0.01
Correcto.
:::
:::si 1.46
Falta el 2. Se comparan dos hospitales y los dos varían.
:::
:::pista
$\sqrt{0.64}=0.8$.
:::
:::solución
$e^{0.6745\cdot0.8}=e^{0.54}=1.72$.
:::
### De la razón a la varianza
Un artículo informa una razón de momios mediana de 2. ¿Cuál es la varianza entre grupos?
:::respuesta 0.53 0.005
Correcto.
:::
:::si 1.06
Falta dividir entre 2.
:::
:::pista
$(\ln2/0.6745)^2/2$.
:::
:::solución
$0.6931/0.6745=1.028$. Al cuadrado, 1.056. La mitad es 0.53.
:::
### Pares en contra
Una variable de la escuela tiene coeficiente de 0.4 y la varianza entre escuelas es 0.5. ¿En qué porcentaje de pares gana la escuela que no tiene esa variable?
:::respuesta 34.5 0.1 %
Correcto.
:::
:::si 65.5
Es la parte en que gana la que sí la tiene.
:::
:::pista
$\Phi(-0.4/1)$.
:::
:::solución
$\Phi(-0.4)=0.345$.
:::
### Lectura de una tabla
La razón de momios mediana entre colegios es 1.6. La del sexo del alumno es 1.3. ¿Qué se puede decir?
:::opciones
- Entre dos colegios al azar, la diferencia suele ser mayor que entre hombres y mujeres :: Correcto. Las dos están en la misma escala.
- El colegio causa 60 % más :: Los colegios también se diferencian por los alumnos que reciben.
- Nada, son medidas distintas :: Se construyó justo para poder compararlas.
:::
:::pista
¿En qué escala están las dos?
:::
:::solución
La mediana es sobre pares de colegios. En la mitad de los pares la diferencia es mayor que 1.6.
:::
### Doble de desviación
Demuestra que si la desviación entre grupos se duplica, la razón de momios mediana queda al cuadrado.
:::pista
Escribe la fórmula con $\tau$ fuera de la raíz.
:::
:::solución
$\text{RMM}=e^{0.6745\sqrt2\,\tau}$. Con $2\tau$ en lugar de $\tau$, el exponente se duplica. Y $e^{2a}=(e^a)^2$. Una razón de 1.5 pasa a 2.25.
:::

## Cuándo no vale
- **La varianza entre grupos es casi cero o se estimó con pocos grupos.** La razón hereda toda su incertidumbre. Se informa con un intervalo.
- **Se comparan dos modelos con variables distintas.** En una logística, la escala cambia al agregar variables: [[coeficientes-logit]].
- **Se lee como el efecto de un grupo en particular.** Es un resumen de pares, no el resultado de nadie.

## En R
```r
rmm <- function(t2) exp(qnorm(0.75) * sqrt(2 * t2))
round(rmm(c(0.32, 0.5)), 2)                   # 1.72 y 1.96
round((log(2) / qnorm(0.75))^2 / 2, 2)        # 0.53
round(pnorm(-log(1.5) / sqrt(2 * 0.5)), 2)    # 0.34
round(0.5 / (0.5 + pi^2 / 3), 2)              # 0.13
```

## Para el informe
"Dos hogares con las mismas características, en centros poblados distintos, tienen momios de tratar el agua que se diferencian 1.96 veces en la mediana. Es más que lo asociado con la educación (1.4)."

## Dónde leerlo
El <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5575471" target="_blank" rel="noreferrer">artículo de Peter Austin y Juan Merlo</a> da estas fórmulas y las aplica a la mortalidad en 154 hospitales. En inglés.

## Explícalo sin mirar
1. Qué dos personas se comparan.
1. De dónde sale el 2 de la fórmula.
1. Por qué se puede poner al lado de otras razones de momios.
:::modelo De dónde sale el 2 de la fórmula.
Se comparan dos grupos tomados al azar, y cada uno se aparta del promedio por su cuenta. La diferencia entre ellos varía por los dos. Como son independientes, la varianza de la diferencia es la suma de dos varianzas iguales.
- Son dos grupos al azar.
- Cada uno aporta su varianza.
- Las varianzas de cosas independientes se suman.
falta | Que después se toma la raíz para volver a una desviación.
:::
