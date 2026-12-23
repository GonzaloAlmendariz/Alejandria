---
en: weight share method, multiplicity
simbolos: ["Lᵢ"]
alias: [multiplicidad, muestreo indirecto, indirect sampling, weight share method, método del peso compartido, un alumno en varios cursos, encuesta en aulas, varias aulas, duplicados en el marco, alumnos matriculados en varios cursos]
preguntas: ["Un alumno lleva seis cursos y puede caer por seis aulas, ¿cómo lo peso?", "¿Qué pregunta debo agregar si encuesto en aulas?"]
respuesta: "Quien está en más aulas tiene más puertas para entrar a tu muestra. Divide su peso entre el número de aulas donde pudo salir."
formula: '\hat t=\sum_{g\in\mathcal S}\frac1{\pi_g}\sum_{i\in g}\frac{y_i}{L_i}'
figura: varias-aulas
apuesta:
  p: "Sorteas clases y encuestas a todos los presentes. Quienes llevan más cursos están más satisfechos. ¿Hacia dónde se va tu porcentaje de satisfechos?"
  o: [Hacia arriba, Hacia abajo, "Queda bien, porque las aulas se sortearon"]
  x: "Las aulas se sortearon por igual, los alumnos no. Quien lleva seis cursos tiene seis maneras de aparecer."
confunde:
  - [dos-etapas, "Allí cada alumno está en una sola aula."]
  - [referidos, "Es la misma corrección, con contactos en vez de cursos."]
---
## Notación
Dos aulas y tres alumnos. Ana lleva las dos; Beto, la 1, y Carla, la 2. Tienen 6, 2 y 4 años de estudio pendientes. Se sortea una de las dos aulas.
- $g,\;\pi_g$ | **El aula y su probabilidad** de salir. | $\tfrac12$ y $\tfrac12$
- $L_i$ | **En cuántas aulas del marco está la persona $i$.** | $2,\,1,\,1$
- $y_i$ | **Su dato.** | $6,\,2,\,4$
- $t=\sum_iy_i$ | **El total real.** Cada persona cuenta una vez. | $12$
- $z_g=\sum_{i\in g}y_i/L_i$ | **Lo que aporta el aula,** con cada persona repartida. | $5$ y $7$
- $\bar L$ | **El promedio de aulas por persona.** | $\tfrac43$

## Definición y supuestos
Hay un **marco** de aulas, y una **población** de personas. Cada persona está en una o más aulas. Se sortean aulas y se encuesta a todas las personas de las que salieron.

Se supone que:
1. Toda persona está en al menos un aula: $L_i\ge1$.
1. Conoces $L_i$ de cada encuestado, aunque sus otras aulas no hayan salido.
1. Cada aula tiene $\pi_g>0$.

Si alguien aparece por dos aulas de la muestra, se cuenta en las dos.

## Teorema
### a. Repartir el peso
$$E\Bigl(\sum_{g\in\mathcal S}\frac{z_g}{\pi_g}\Bigr)=t$$
### b. Qué pasa si no repartes
Con aulas de igual probabilidad, el promedio de todos los cuestionarios tiende a
$$\frac{\sum_iL_iy_i}{\sum_iL_i}=\bar y_{\mathcal U}+\frac{\operatorname{Cov}(L,y)}{\bar L}$$

## Demostración
### 1. Sumar por aulas es sumar por personas
Suma $z_g$ sobre **todas** las aulas del marco. La persona $i$ aparece en $L_i$ de ellas, y en cada una aporta $y_i/L_i$. En total aporta $y_i$:
$$\sum_gz_g=\sum_i\underbrace{L_i\cdot\frac{y_i}{L_i}}_{y_i}=t$$
:::cuenta Con las dos aulas
Aula 1: $\tfrac62+2=5$. Aula 2: $\tfrac62+4=7$. Suman 12.
:::
### 2. Las aulas se sortearon bien
$\sum_{\mathcal S}z_g/\pi_g$ es el estimador que ya conoces, aplicado a las aulas. Su esperanza es $\sum_gz_g=t$. **Queda probado (a).**
:::usa horvitz
Cada unidad sorteada, entre su probabilidad.
:::
:::nota No hizo falta la probabilidad de la persona
Calcularla sería difícil: habría que saber qué aulas pueden salir juntas. Repartir el peso lo evita.
:::
### 3. Sin repartir
Si todas las aulas tienen la misma probabilidad, cada persona aparece en promedio un número de veces proporcional a $L_i$. Los cuestionarios se acercan a $\sum L_iy_i/\sum L_i$. Es la misma fórmula de la no respuesta, con $L_i$ donde estaba $\varphi_i$. **Queda probado (b).**
:::usa no-responde
Sesgo igual a covarianza entre promedio.
:::

## Un ejemplo resuelto
Mil alumnos. 600 llevan seis cursos y 400 llevan tres. Están satisfechos el 70 % de los primeros y el 40 % de los segundos. El valor real es 58 %.

**Sin repartir.** Hay $3600+1200=4800$ asientos ocupados. El 75 % son de alumnos de seis cursos, que son el 60 %. Tiendes a $0.75\cdot70+0.25\cdot40=62.5\,\%$.

**Repartiendo.** Cada cuestionario pesa $\tfrac16$ o $\tfrac13$:
$$\frac{3600\cdot\frac16\cdot70+1200\cdot\frac13\cdot40}{3600\cdot\frac16+1200\cdot\frac13}=\frac{42\,000+16\,000}{600+400}=58\,\%$$

:::nota La pregunta que falta en el cuestionario
"¿Cuántos cursos llevas este ciclo?" O pídelo al registro. Cuenta solo los cursos que estaban en tu lista de aulas.
:::

## Problemas
### Su peso
Las aulas tienen probabilidad $\tfrac1{20}$ y se encuesta a todos. Un alumno lleva 5 cursos del marco. ¿Cuánto pesa su cuestionario?
:::respuesta 4
Correcto.
:::
:::si 20
Ese es el peso del aula. Falta repartirlo.
:::
:::si 100
Multiplicaste. Tiene más puertas de entrada, así que pesa menos.
:::
:::pista
$\dfrac1{\pi_g}\cdot\dfrac1{L_i}$.
:::
:::solución
$20/5=4$.
:::
### Cuánto se desvía
La mitad de los alumnos lleva 2 cursos y la otra mitad, 6. Trabajan 30 y 10 horas por semana. El promedio real es 20. ¿A cuánto tiende el promedio de los cuestionarios sin repartir?
:::respuesta 15
Correcto.
:::
:::si 20
Eso sería con el mismo número de cursos para todos.
:::
:::si 25
Pesaste al revés: aparece más quien lleva más cursos.
:::
:::pista
$\dfrac{2\cdot30+6\cdot10}{2+6}$.
:::
:::solución
$120/8=15$.
:::
### El que sale dos veces
Un alumno está en dos de las aulas sorteadas y contesta el mismo cuestionario en la primera. En la segunda ya no lo llena. ¿Qué haces?
:::opciones
- Lo cuentas en las dos, copiando sus respuestas :: Correcto. La demostración necesita que aporte en cada aula sorteada donde está.
- Lo cuentas una vez y nada más :: El estimador se queda corto: faltaría su aporte en la segunda aula.
- Lo borras de las dos :: Pierdes justamente a quienes más cursos llevan.
:::
:::pista
En el paso 1, ¿cuántas veces aparece cada persona?
:::
:::solución
La primera. Para eso hace falta un código que lo identifique sin revelar quién es.
:::
### Faltaron alumnos
El día de la encuesta faltó el 30 % de los matriculados. ¿Repartir el peso lo corrige?
:::opciones
- No, eso es falta de respuesta y necesita otro ajuste :: Correcto. Repartir corrige las puertas de entrada, no a quien no estaba.
- Sí, porque el peso considera todos sus cursos :: Considera los cursos, no la asistencia.
- Solo si faltaron al azar :: Si faltaron al azar no hay nada que corregir.
:::
:::pista
¿Qué parte de la demostración usa que encuestaste a todos los del aula?
:::
:::solución
La primera. Va después el ajuste por celdas.
:::
### También con hogares
En una encuesta que parte de una lista de teléfonos, un hogar puede tener varias líneas. Escribe $L_i$, el marco y la población, y el peso de un hogar con 3 líneas si cada línea sale con probabilidad $\tfrac1{500}$.
:::pista
Las líneas hacen el papel de las aulas.
:::
:::solución
El marco son las líneas y la población, los hogares. $L_i$ es el número de líneas del hogar, y su peso es $500/3\approx166.7$. Hay que preguntar cuántas líneas tiene, sin contar las que no están en la lista.
:::

## Cuándo no vale
- **Si $L_i$ está mal informado,** el sesgo vuelve. La gente olvida cursos; el registro, no.
- **Si solo encuestas a parte del aula,** multiplica además por el inverso de esa segunda probabilidad.
- **Quien no está en ningún aula no existe para tu encuesta.** Los que dejaron el ciclo, por ejemplo.

## En R
```r
# una fila por cuestionario; cursos = aulas del marco donde está
base$peso <- (1 / base$prob_aula) / base$cursos

n <- c(3600, 1200); L <- c(6, 3); si <- c(70, 40)
weighted.mean(si, n)         # 62.5, sin repartir
weighted.mean(si, n / L)     # 58
```

## Para el informe
"Como un estudiante puede estar matriculado en varios cursos, su peso se dividió entre el número de cursos en que pudo ser seleccionado."

## Dónde leerlo
Deville y Lavallée desarrollan el muestreo indirecto. Hay una explicación corta de <a href="https://www150.statcan.gc.ca/n1/pub/12-001-x/2013001/article/11829/section2-eng.htm" target="_blank" rel="noreferrer">Statistics Canada</a>. @lohr(6.4) da el estimador que se usa en el segundo paso.

## Explícalo sin mirar
1. Quién aparece de más cuando encuestas en aulas.
1. Por qué el reparto suma exactamente 1 por persona.
1. Qué le preguntarías a cada alumno para poder ponderar.
1. Qué problema no resuelve esta corrección.
