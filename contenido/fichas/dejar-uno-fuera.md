---
en: leave-one-out analysis
simbolos: []
alias: [dejar uno fuera, leave-one-out, sensibilidad de un metaanálisis, estudio influyente, análisis de influencia, un estudio domina el promedio]
preguntas: ["¿El resultado depende de un solo estudio?", "Un estudio da algo muy distinto. ¿Lo saco?"]
respuesta: "Se repite el promedio quitando un estudio cada vez. Si al quitar uno cambia la conclusión, el resultado es de ese estudio y no del conjunto."
confunde:
  - [validacion-cruzada, "También deja casos fuera por turno, para medir cuánto se equivoca una predicción. Aquí, para ver de quién depende un promedio."]
  - [boot-no, "El bootstrap repite la cuenta con muestras sacadas al azar. Aquí se quita un estudio por vez, sin azar."]
---
## La idea
Con pocos estudios, uno solo puede mandar. Hay dos maneras: **porque pesa mucho** o **porque está muy lejos** de los demás. Un estudio chico y extraño llama la atención y casi no mueve el promedio.

Al quitar el estudio $i$, el promedio queda en
:::anota
$$\frac{\n{1}{W}\,\bar y-w_i\,y_i}{\n{2}{W-w_i}}$$
1 arriba | la suma de los pesos
2 abajo | la suma sin ese estudio
:::

**Qué se mira:** si cambia el signo, si deja de ser significativo, y si baja mucho el desacuerdo entre estudios. Lo último señala al que no se parece a los demás.

**Encontrarlo no es permiso para sacarlo.** Se busca la razón: otra población, otra dosis, un error al copiar los datos. Si la hay y el protocolo lo permite, se saca y se dice. Si no, se quedan todos y se muestran los dos resultados.

## Un ejemplo resuelto
Cinco estudios inventados, con un promedio de 0.13 desviaciones.

| Estudio | Efecto | Peso | Promedio sin él |
|:--|--:|--:|--:|
| Arequipa | 0.10 | 55 % | 0.17 |
| Cusco | 0.25 | 14 % | 0.11 |
| Ica | 0.40 | 3 % | 0.12 |
| Lima | 0.05 | 22 % | 0.16 |
| Puno | 0.30 | 6 % | 0.12 |

:::anota
$$\frac{0.131-\n{1}{0.551\cdot0.10}}{\n{2}{1-0.551}}=0.17$$
1 arriba | el aporte de Arequipa
2 abajo | el peso que queda
:::

Va de 0.11 a 0.17: todos los promedios son positivos y parecidos. **Ica tiene el efecto más raro y casi no cambia nada. Arequipa está cerca del centro y es la que más lo mueve,** porque pesa más que todas las otras juntas.

## Problemas
### Promedio sin un estudio
Cuatro estudios de igual peso promedian 5. Uno de ellos dio 14. ¿Cuál es el promedio sin él?
:::respuesta 2 0.005
Correcto.
:::
:::si -9
Se quita el estudio de la suma total, no del promedio.
:::
:::pista
La suma de los cuatro es 20.
:::
:::solución
$(20-14)/3=2$. Más de la mitad del efecto venía de un estudio.
:::
### Peso de un estudio dominante
Un estudio tiene el 80 % del peso y dio 0.10. El promedio de todos es 0.14. ¿Cuánto da el promedio sin él?
:::respuesta 0.3 0.001
Correcto.
:::
:::si 0.04
Falta dividir entre el peso que queda, 0.2.
:::
:::pista
$(0.14-0.8\cdot0.10)/0.2$.
:::
:::solución
$0.06/0.2=0.30$. Los demás dan el triple que el grande. Si el grande es el mejor hecho, los otros son los que preocupan.
:::
### Estudio que cambia la conclusión
Al quitar un estudio de siete, el efecto deja de ser significativo. No se le encuentra ningún defecto. ¿Qué se hace?
:::opciones
- Se deja, se muestran los dos resultados y se dice que la conclusión depende de él :: Correcto. Es información para quien decide.
- Se saca, porque es el que causa el problema :: No tiene ningún defecto. Sacarlo por su resultado es elegir la respuesta.
- Se deja y no se comenta, porque el análisis planeado sale bien :: El lector debe saber que siete estudios se apoyan en uno.
:::
:::pista
¿La razón para sacarlo existía antes de ver el resultado?
:::
:::solución
Las reglas para incluir estudios se escriben antes. Después, se informa cuánto pesa cada decisión.
:::

## Cuándo no vale
- **Si hay dos estudios raros parecidos,** al quitar uno el otro lo reemplaza y no se nota ninguno.
- **Con tres o cuatro estudios,** quitar cualquiera cambia todo. No es un hallazgo.
- **No detecta un sesgo que comparten todos.**

## En R
```r
library(metafor)
lugar <- c("Arequipa", "Cusco", "Ica", "Lima", "Puno")
m <- rma(c(.10, .25, .40, .05, .30), sei = c(.05, .10, .20, .08, .15),
         method = "FE", slab = lugar)
round(leave1out(m)$estimate, 2)         # 0.17, 0.11, 0.12, 0.16 y 0.12
```

## Para el informe
"El resultado no depende de un solo estudio: al quitar cada uno, el efecto queda entre 0.11 y 0.17 desviaciones."

## Dónde leerlo
La <a href="https://doing-meta.guide/heterogeneity" target="_blank" rel="noreferrer">guía de Harrer y otros</a> muestra varias medidas de influencia y advierte sobre quitar estudios sin una regla previa. En inglés.
