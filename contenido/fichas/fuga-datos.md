---
en: data leakage
simbolos: []
alias: [fuga de información, data leakage, leakage, filtración de datos, contaminación de la muestra de prueba, modelo demasiado bueno, variable del futuro, preprocesar antes de separar]
preguntas: ["Mi modelo acierta el 98 %. ¿Lo creo?", "¿Por qué el modelo falló al usarlo de verdad?"]
respuesta: "El modelo vio, sin que nadie lo notara, algo que no tendrá al usarse. Se ve excelente en la prueba y falla en la práctica."
formula: |
  $$\n{1}{0.95}\;\longrightarrow\;\n{2}{0.70}$$
  1 arriba | acierto al ordenar, con una variable del futuro
  2 abajo | el acierto sin ella, que es el real
  lee | de cero punto noventa y cinco a cero punto setenta.
confunde:
  - [sobreajuste, "Ahí el modelo memoriza sus propios datos, y los datos apartados lo descubren. Con una fuga, los datos apartados también están contaminados y no avisan."]
  - [filtraciones, "Esas filtraciones son de un experimento: gente de un grupo que recibe lo del otro."]
---
## La idea
Los datos apartados existen para imitar el futuro. Hay una **fuga** cuando la información del futuro entra igual. Hay tres caminos.

**1. Una variable que no se tendría a tiempo.** Se quiere predecir en marzo quién dejará el colegio, y una de las variables es "faltas en el año". Quien dejó el colegio en junio tiene muchas faltas *porque* lo dejó. En marzo ese dato no existe.

**2. Preparar los datos antes de separarlos.** Elegir variables, rellenar vacíos o repetir casos poco frecuentes con toda la base, y separar después. Los casos apartados ya participaron.

**3. Casos emparentados a los dos lados.** Alumnos de la misma escuela, visitas de la misma persona o filas repetidas. El modelo reconoce la escuela, no aprende la regla.

**No es raro.** Una revisión encontró fugas en investigaciones de 17 campos, con cerca de 300 artículos afectados. En los que predecían guerras civiles, cuatro decían que un modelo complejo superaba a la regresión logística. Al corregir la fuga, la ventaja casi desapareció en los cuatro.

**La pregunta que las encuentra casi todas:** el día en que se use el modelo, ¿tendría yo este dato, así como está?

## Un ejemplo resuelto
Un modelo predice en marzo qué estudiantes dejarán el colegio. Hay 6000 alumnos de 60 escuelas, datos inventados. El acierto se mide con el área bajo la curva: 0.5 es azar y 1 es perfecto.

| Qué se hizo | Área con los datos apartados |
|:--|--:|
| Todo como venía | 0.95 |
| Sin "faltas en el año", que no existe en marzo | 0.81 |
| Además, vacíos rellenados solo con los datos de ajuste | 0.79 |
| Además, 12 escuelas enteras apartadas, no alumnos sueltos | **0.70** |

:::anota
$$\n{1}{0.95-0.81}=0.14\qquad\n{2}{0.79-0.70}=0.09$$
1 arriba | por la variable del futuro
2 abajo | por reconocer escuelas
:::

El 0.70 parece malo al lado del 0.95. Es el único que dice cómo le irá el próximo marzo en escuelas nuevas.

## Problemas
### Escuelas apartadas
Una base tiene 80 escuelas y se quiere apartar el 25 % para la prueba, sin escuelas partidas. ¿Cuántas escuelas se apartan?
:::respuesta 20 0.4
Correcto.
:::
:::si 60
Esas son las que quedan para ajustar el modelo.
:::
:::si 25
Ese es el porcentaje. Falta aplicarlo a 80.
:::
:::pista
$0.25\cdot80$.
:::
:::solución
$20$ escuelas completas, elegidas al azar.
:::
### Filas repetidas
Una base de 10\,000 filas tiene 1500 copias exactas de otras. Se aparta al azar el 20 % de las filas. ¿Cuántas de las copias, más o menos, tendrán a su gemela en los datos de ajuste?
:::respuesta 1200 30
Correcto.
:::
:::si 1500
Esas son todas las copias. Algunas gemelas también cayeron entre las apartadas.
:::
:::si 300
Esas son las que tienen a su gemela entre las apartadas.
:::
:::pista
Cada gemela queda en los datos de ajuste con probabilidad 0.8.
:::
:::solución
$1500\cdot0.8=1200$. Los duplicados se quitan antes de separar: [[duplicados]].
:::
### Encontrar la fuga
Un banco predice quién dejará de pagar. La variable que más pesa es "número de llamadas de cobranza". ¿Qué pasa?
:::opciones
- Las llamadas empiezan cuando ya dejó de pagar :: Correcto. Es una consecuencia del resultado, y no existe al dar el crédito.
- Nada, es una buena variable :: Es buena para adivinar lo que ya pasó.
- Falta agregar más variables :: Agregar otras no quita la que sobra.
:::
:::pista
¿Cuándo se hace la primera llamada?
:::
:::solución
Se arma una tabla con la fecha en que se conoce cada variable, y se queda solo lo que existe antes del momento de decidir.
:::

## Cuándo no vale
- **Si el modelo se usará en las mismas escuelas,** apartar alumnos sueltos puede ser lo correcto. Lo que se aparta tiene que parecerse al uso.
- **Con datos en el tiempo,** se aparta lo último, no un mes al azar.
- **Un acierto muy alto no prueba una fuga,** pero obliga a buscarla.
- **Usar un dato del futuro es válido para describir** o para rellenar un vacío. Es un error solo si se quiere predecir.

## En R
```r
set.seed(4); n <- 100; y <- rbinom(n, 1, 0.5); X <- matrix(rnorm(n * 2000), n)   # puro ruido
elige <- function(f) order(-abs(cor(X[f, ], y[f])))[1:10]
mide <- function(limpio) mean(replicate(40, { a <- sample(n, 70); v <- elige(if (limpio) a else 1:n)
  m <- lm.fit(cbind(1, X[a, v]), y[a]); mean((cbind(1, X[-a, v]) %*% m$coef > 0.5) == y[-a]) }))
c(con_fuga = mide(FALSE), sin_fuga = mide(TRUE))     # cerca de 0.8 y de 0.5
```

## Para el informe
"Se usaron solo datos conocidos hasta el 15 de marzo. Se apartaron 12 escuelas completas antes de cualquier preparación, y se usaron una sola vez, al final."

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10499856" target="_blank" rel="noreferrer">Kapoor y Narayanan</a> clasifican ocho tipos de fuga, rehacen los estudios de guerras civiles y proponen una hoja de preguntas para descubrirlas. En inglés.
