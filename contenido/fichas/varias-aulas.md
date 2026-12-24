---
en: weight share method, multiplicity
simbolos: ["Lᵢ"]
alias: [multiplicidad, muestreo indirecto, indirect sampling, weight share method, método del peso compartido, un alumno en varios cursos, encuesta en aulas, varias aulas, duplicados en el marco, alumnos matriculados en varios cursos]
preguntas: ["Un alumno lleva seis cursos y puede caer por seis aulas, ¿cómo lo peso?", "¿Qué pregunta debo agregar si encuesto en aulas?"]
respuesta: "Quien está en más aulas tiene más opciones de entrar a tu muestra. Divide su peso entre el número de aulas donde pudo salir."
formula: |
  $$\hat t=\n{1}{\sum_{g\in\mathcal S}}\n{2}{\frac1{\pi_g}}\sum_{i\in g}\frac{\n{3}{y_i}}{\n{4}{L_i}}$$
  1 abajo | recorre las aulas que salieron
  2 arriba | el peso del aula
  3 arriba | lo que contestó cada alumno
  4 abajo | en cuántas aulas pudo salir
  lee | cada alumno se reparte entre sus aulas, y cada aula pesa según su sorteo.
figura: varias-aulas
apuesta:
  p: "Sorteas clases y encuestas a todos los presentes. Quienes llevan más cursos están más satisfechos. ¿Qué sesgo tiene tu porcentaje de satisfechos?"
  o: [Hacia arriba, Hacia abajo, "Queda bien, porque las aulas se sortearon"]
  x: "Las aulas se sortearon por igual, los alumnos no. Quien lleva seis cursos tiene seis maneras de aparecer."
confunde:
  - [dos-etapas, "**\"Si las aulas se sortearon por igual, los alumnos también.\"** Es falso si unos llevan más cursos que otros. Quien está en seis aulas tiene más opciones de salir que quien está en una. En la otra ficha, cada alumno está en una sola aula."]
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
- $\mathcal S$ | **Las aulas que salieron.** |
- $\bar y_{\mathcal U}$ | **El promedio real,** con cada persona contada una vez. | $4$

:::boceto reparte 2 1 1

:::anota
$$z_1=\frac{\n{1}{6}}{\n{2}{2}}+\frac{\n{3}{2}}1=5$$
1 arriba | los años de Ana
2 abajo | va por mitades: está en dos aulas
3 arriba | Beto entra completo
:::

## Definición y supuestos
Hay un **marco** de aulas, y una **población** de personas. Cada persona está en una o más aulas. Se sortean aulas y se encuesta a todas las personas de las que salieron.

Se supone que:
1. Toda persona está en al menos un aula: $L_i\ge1$.
1. Conoces $L_i$ de cada encuestado, aunque sus otras aulas no hayan salido.
1. Cada aula tiene $\pi_g>0$.

Si alguien aparece por dos aulas de la muestra, se cuenta en las dos.

## Teorema
### a. Total con el peso repartido
:::anota
$$\n{1}{E}\Bigl(\sum_{g\in\mathcal S}\frac{\n{2}{z_g}}{\pi_g}\Bigr)=\n{3}{t}$$
1 abajo | en promedio, si repites el sorteo
2 arriba | el aula, con sus alumnos ya repartidos
3 abajo | el total real: cada persona una vez
:::
### b. Sesgo sin repartir
Con aulas de igual probabilidad, el promedio de todos los cuestionarios tiende a
:::anota
$$\frac{\sum_i\n{1}{L_i}y_i}{\sum_iL_i}=\n{2}{\bar y_{\mathcal U}}+\n{3}{\frac{\operatorname{Cov}(L,y)}{\bar L}}$$
1 arriba | quien lleva seis cursos cuenta seis veces
2 abajo | el promedio real
3 arriba | lo que te desvías
:::

## Demostración
**El plan.** Un alumno puede entrar por varias aulas, y calcular su probabilidad es difícil. En vez de eso, su dato se reparte en partes iguales entre sus aulas. Así, al sumar todas las aulas cada alumno cuenta una vez, y basta usar Horvitz-Thompson con las aulas. (b) muestra qué pasa si no se reparte.

### 1. Suma por aulas y suma por personas
Suma $z_g$ sobre **todas** las aulas del marco. La persona $i$ aparece en $L_i$ de ellas, y en cada una aporta $y_i/L_i$. En total aporta $y_i$:
:::anota
$$\sum_gz_g=\sum_i\n{1}{L_i}\cdot\n{2}{\frac{y_i}{L_i}}=\sum_iy_i=t$$
1 arriba | las veces que aparece la persona
2 abajo | lo que pone cada vez; se cancela
:::
:::cuenta Con las dos aulas
Aula 1: $\tfrac62+2=5$. Aula 2: $\tfrac62+4=7$. Suman 12.
:::
### 2. Horvitz-Thompson con aulas
Es el estimador que ya conoces, aplicado a las aulas:
:::anota
$$E\Bigl(\sum_{g\in\mathcal S}\frac{z_g}{\pi_g}\Bigr)=\sum_g\n{1}{\pi_g}\,\frac{z_g}{\n{2}{\pi_g}}=\sum_gz_g=t$$
1 arriba | qué tan seguido sale el aula
2 abajo | lo que pesa cuando sale; se cancelan
:::
**Queda probado (a).**
:::usa horvitz
Cada unidad sorteada, entre su probabilidad.
:::
:::cuenta Con las dos aulas
Si sale la 1, estimas $5/\tfrac12=10$. Si sale la 2, $7/\tfrac12=14$. El promedio es 12, el total real.
:::
:::nota Probabilidad de cada persona
Calcularla sería difícil: habría que saber qué aulas pueden salir juntas. Repartir el peso lo evita.
:::
### 3. Promedio sin repartir
Si todas las aulas tienen la misma probabilidad, cada persona aparece en promedio un número de veces proporcional a $L_i$. Es la fórmula de la no respuesta con otra letra:
:::anota
$$\frac{\sum\n{1}{\varphi_i}\,y_i}{\sum\varphi_i}\;\longrightarrow\;\frac{\sum\n{2}{L_i}\,y_i}{\sum L_i}$$
1 arriba | allá, qué tanto abre la puerta
2 arriba | aquí, en cuántas aulas está
:::
**Queda probado (b).**
:::usa no-responde a
El sesgo es la covarianza dividida entre el promedio.
:::
:::cuenta Con los tres alumnos
$\dfrac{2\cdot6+1\cdot2+1\cdot4}{4}=4.5$ y el promedio real es 4. Ana, que lleva dos aulas, cuenta doble.
:::

## Un ejemplo resuelto
Mil alumnos. 600 llevan seis cursos y 400 llevan tres. Están satisfechos el 70 % de los primeros y el 40 % de los segundos. El valor real es 58 %.

**Sin repartir.** Hay $3600+1200=4800$ asientos ocupados.
:::anota
$$\n{1}{\frac{3600}{4800}}\cdot70+\n{2}{\frac{1200}{4800}}\cdot40=\n{3}{62.5\,\%}$$
1 arriba | seis cursos: 75 % de los asientos, 60 % de la gente
2 abajo | tres cursos: 25 % y 40 %
3 arriba | 4.5 puntos de más
:::

**Repartiendo.** Cada cuestionario pesa $\tfrac16$ o $\tfrac13$:
:::anota
$$\frac{\n{1}{3600\cdot\frac16}\cdot70+\n{2}{1200\cdot\frac13}\cdot40}{\n{3}{600+400}}=58\,\%$$
1 arriba | 600 personas, ya sin repetir
2 arriba | 400 personas
3 abajo | mil alumnos otra vez
:::

:::nota Pregunta para el cuestionario
"¿Cuántos cursos llevas este ciclo?" O pídelo al registro. Cuenta solo los cursos que estaban en tu lista de aulas.
:::

## Problemas
### Peso de un alumno con cinco cursos
Las aulas tienen probabilidad $\tfrac1{20}$ y se encuesta a todos. Un alumno lleva 5 cursos del marco. ¿Cuánto pesa su cuestionario?
:::respuesta 4
Correcto.
:::
:::si 20
Ese es el peso del aula. Falta repartirlo.
:::
:::si 100
Multiplicaste. Tiene más opciones de salir, así que pesa menos.
:::
:::pista
$\dfrac1{\pi_g}\cdot\dfrac1{L_i}$.
:::
:::solución
:::anota
$$\n{1}{20}\cdot\n{2}{\frac15}=4$$
1 arriba | lo que pesa el aula
2 abajo | está en cinco aulas: un quinto en cada una
:::
:::
### Promedio de horas sin repartir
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
Quien lleva más cursos aparece más veces. Pesa a cada grupo por esas veces.
:::
:::pista
$\dfrac{2\cdot30+6\cdot10}{2+6}$.
:::
:::solución
:::anota
$$\frac{\n{1}{2\cdot30}+\n{2}{6\cdot10}}{\n{3}{2+6}}=15$$
1 arriba | el que más trabaja sale dos veces
2 arriba | el que menos trabaja, seis
3 abajo | ocho cuestionarios por cada dos alumnos
:::
:::
### Alumno en dos aulas sorteadas
Un alumno está en dos de las aulas sorteadas y contesta el mismo cuestionario en la primera. En la segunda ya no lo llena. ¿Qué haces?
:::opciones
- Lo cuentas en las dos :: Correcto. La demostración necesita que aporte en cada aula sorteada donde está.
- Lo cuentas una vez y nada más :: El estimador se queda corto: faltaría su aporte en la segunda aula.
- Lo borras de las dos :: Pierdes justamente a quienes más cursos llevan.
:::
:::pista
En el paso 1, ¿cuántas veces aparece cada persona?
:::
:::solución
La primera. Para eso hace falta un código que lo identifique sin revelar quién es.
:::
### Alumnos ausentes
El día de la encuesta faltó el 30 % de los matriculados. ¿Repartir el peso lo corrige?
:::opciones
- No, eso es falta de respuesta y necesita otro ajuste :: Correcto. Repartir corrige las opciones de salir, pero no la ausencia.
- Sí, porque el peso considera todos sus cursos :: Considera los cursos, no la asistencia.
- Solo si faltaron al azar :: Si faltaron al azar no hay nada que corregir.
:::
:::pista
¿Qué parte de la demostración usa que encuestaste a todos los del aula?
:::
:::solución
La primera. Va después el ajuste por celdas.
:::
### Hogares con varias líneas telefónicas
En una encuesta que parte de una lista de teléfonos, un hogar puede tener varias líneas. Escribe $L_i$, el marco y la población, y el peso de un hogar con 3 líneas si cada línea sale con probabilidad $\tfrac1{500}$.
:::pista
Las líneas hacen el papel de las aulas.
:::
:::solución
El marco son las líneas y la población, los hogares. $L_i$ es el número de líneas del hogar.
:::anota
$$\frac{\n{1}{500}}{\n{2}{3}}\approx166.7$$
1 arriba | el peso de cada línea
2 abajo | tres líneas, tres formas de salir
:::
Hay que preguntar cuántas líneas tiene, sin contar las que no están en la lista.
:::

## Cuándo no vale
- **Si $L_i$ está mal informado,** el sesgo vuelve. La gente olvida cursos, y el registro no.
- **Si solo encuestas a parte del aula,** multiplica además por el inverso de esa segunda probabilidad.
- **Quien no está en ningún aula queda fuera de tu encuesta.** Los que dejaron el ciclo, por ejemplo.

## En R
```r
# una fila por cuestionario; cursos = aulas del marco donde está
base$peso <- (1 / base$prob_aula) / base$cursos

n <- c(3600, 1200); L <- c(6, 3); si <- c(70, 40)
weighted.mean(si, n)         # 62.5, sin repartir
weighted.mean(si, n / L)     # 58
```

## Para el informe
:::anota
"Como un estudiante puede estar matriculado en varios cursos, su peso {1:se dividió} entre el número de cursos {2:en que pudo ser seleccionado}."
1 abajo | para que nadie cuente dos veces
2 abajo | solo los que estaban en tu lista
:::

## Dónde leerlo
Deville y Lavallée desarrollan el muestreo indirecto. Hay una explicación corta de <a href="https://www150.statcan.gc.ca/n1/pub/12-001-x/2013001/article/11829/section2-eng.htm" target="_blank" rel="noreferrer">Statistics Canada</a>. @lohr(6.4) da el estimador que se usa en el segundo paso.

## Explícalo sin mirar
1. Quién aparece de más cuando encuestas en aulas.
1. Por qué el reparto suma exactamente 1 por persona.
1. Qué le preguntarías a cada alumno para poder ponderar.
1. Qué problema no resuelve esta corrección.
:::modelo Por qué el reparto suma exactamente 1 por persona.
Un alumno con cuatro cursos puede aparecer por cuatro aulas. Si en cada una lleva un cuarto de su peso, las cuatro partes suman uno. Así cuenta como una persona, igual que quien lleva un solo curso. El sorteo de aulas ya se corrige aparte, con el peso del aula.
- Hay una parte por cada curso.
- Las partes de una persona suman 1.
- El peso del aula se multiplica aparte.
falta | Dividir entre las aulas que salieron sorteadas. Se divide entre todos los cursos que lleva.
:::
