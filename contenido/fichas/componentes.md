---
en: principal component analysis, PCA
simbolos: [PCA, "λ₁/Σλ"]
alias: [componentes principales, análisis de componentes principales, acp, pca, principal components, índice de riqueza, índice de bienes, índice socioeconómico, wealth index, reducir dimensiones, cargas]
preguntas: ["¿Cómo se arma un índice de riqueza?", "¿Qué hace un análisis de componentes principales?"]
respuesta: "Busca la mejor forma de resumir muchas preguntas en un número: la combinación que más diferencia a la gente. Es la primera dirección propia de sus correlaciones."
formula: |
  $$\n{1}{\max_{\lVert\mathbf a\rVert=1}}\ \n{2}{\mathbf a^{\prime}S\,\mathbf a}=\n{3}{\lambda_1}$$
  1 abajo | prueba todos los pesos, con largo 1
  2 arriba | cuánto diferencia a la gente el índice con esos pesos
  3 abajo | lo más que se puede: el primer valor propio
  lee | la mayor varianza que logra un índice con pesos de largo 1 es el primer valor propio.
figura: componentes
calculadora: componentes
apuesta:
  p: "Tres preguntas tienen correlación de 0.5 entre todas. ¿Qué parte de la varianza junta un solo número?"
  o: ["67 %", "50 %", "33 %"]
  x: "Los valores propios son 2, 0.5 y 0.5. El primero es 2 de 3."
confunde:
  - [validez, "**\"Si el primer componente junta 67 % de la varianza, mide bien la riqueza.\"** Es falso. Junta lo que más diferencia a la gente, y eso puede ser otra cosa. Que sea la riqueza se argumenta aparte."]
  - [fiabilidad, "El alfa pregunta si las preguntas van juntas. Aquí se decide cuánto pesa cada una."]
---
## Notación
- $k$ | **Cuántas preguntas** resumes. | 3 bienes del hogar
- $z_j$ | **La pregunta $j$, estandarizada:** menos su promedio, entre su desviación. |
- $S$ | **La matriz de correlaciones.** | unos en la diagonal
- $\mathbf a$ | **Los pesos** de cada pregunta en el índice, con largo 1. | $(0.63,\ 0.63,\ 0.46)$
- $\mathbf v_j,\ \lambda_j$ | **Direcciones y valores propios** de $S$, de mayor a menor. | $\lambda_1=1.82$
- $c_1=\mathbf v_1'\mathbf z$ | **El primer componente:** el puntaje de un hogar. | $0.91$
- $\mathbf z$ | **Las respuestas estandarizadas de un hogar,** en una columna. |
- $m$ | **Cuántos componentes conservas.** |

### Símbolos de fichas anteriores
- $\lVert\mathbf a\rVert$ | **El largo** de $\mathbf a$. | $1$

:::anota
$$\n{1}{z}_{\n{2}{j}}=\frac{\n{3}{x_j-\bar x_j}}{\n{4}{s_j}}$$
1 arriba | la respuesta, sin unidades
2 abajo | de la pregunta número $j$
3 arriba | cuánto se aparta del promedio
4 abajo | contado en desviaciones
:::

## Definición y supuestos
El **primer componente principal** es la combinación $\mathbf a'\mathbf z$ con más varianza, entre todas las que tienen $\lVert\mathbf a\rVert=1$. El segundo es la de más varianza entre las perpendiculares al primero, y así sigue.
:::anota
$$\text{índice}=\n{1}{a_1}\n{2}{z_1}+a_2z_2+\n{3}{a_3}z_3$$
1 arriba | cuánto pesa la refrigeradora
2 abajo | si el hogar la tiene, estandarizado
3 arriba | cuánto pesa el auto
lee | cada bien, por lo que pesa, y se suma todo en un puntaje.
:::

Sin el límite en el largo no habría máximo: bastaría multiplicar los pesos por mil.

Supuestos: las variables están centradas y, si tienen unidades distintas, estandarizadas. $S$ es simétrica. No se supone nada sobre causas ni sobre qué mide el índice.

## Teorema
### a. Primer componente
$\mathbf a=\mathbf v_1$, y su varianza es $\lambda_1$.
### b. Componentes sin correlación
:::anota
$$\n{1}{V(c_j)=\lambda_j}\qquad\n{2}{\operatorname{Cov}(c_i,c_j)=0}$$
1 abajo | cada uno varía lo que dice su valor propio
2 abajo | si uno sube, el otro no tiende a subir ni a bajar
:::
### c. Reparto de la varianza
$\lambda_1+\dots+\lambda_k$ es la varianza total, que es $k$ si estandarizas. Quedarte con los $m$ primeros deja afuera, en promedio, una distancia al cuadrado de $\lambda_{m+1}+\dots+\lambda_k$ por hogar.

## Demostración
**El plan.** Hay infinitas maneras de dar pesos a las preguntas. Escritos en las direcciones propias de $S$, la varianza es un promedio de los valores propios, y el mayor se alcanza en la primera dirección. Las otras partes usan los mismos ejes: ahí las covarianzas son cero y los largos al cuadrado se suman.

### 1. Pesos en las direcciones propias
Como $S$ es simétrica, tiene $k$ direcciones propias perpendiculares de largo 1. Escribe $\mathbf a=\sum c_j\mathbf v_j$, con $\sum c_j^2=1$. Entonces
:::anota
$$V(\mathbf a'\mathbf z)=\mathbf a'S\mathbf a=\sum_j\n{1}{\lambda_j}\n{2}{c_j^2}\le\n{3}{\lambda_1}$$
1 arriba | lo que varía cada dirección
2 abajo | qué parte de tus pesos va por ahí; suman 1
3 arriba | un promedio no pasa del mayor
:::
con igualdad en $\mathbf a=\mathbf v_1$. Si pides que sea perpendicular a $\mathbf v_1$, entonces $c_1=0$ y el máximo es $\lambda_2$. **Queda probado (a).**
:::usa espectral
Ahí se demuestra que esas direcciones existen siempre.
:::
:::cuenta Los pesos de un índice simple
Con los tres pesos iguales, la varianza es 1.80. Con los del primer componente llega a 1.82.
:::
### 2. Varianzas y covarianzas
:::anota
$$\operatorname{Cov}(c_i,c_j)=\mathbf v_i'\n{1}{S\mathbf v_j}=\n{1}{\lambda_j}\,\n{2}{\mathbf v_i'\mathbf v_j}$$
1 arriba | $S$ solo la estira: es $\lambda_j\mathbf v_j$
2 abajo | 1 si es la misma, 0 si forman ángulo recto
:::
Es $\lambda_j$ si $i=j$, y cero si no, porque son perpendiculares. **Queda probado (b).**
:::usa var-combinacion c
La misma cuenta vale para la covarianza de dos combinaciones.
:::
### 3. Varianza total
El largo al cuadrado de $\mathbf z$ es $\sum z_j^2$ y también $\sum c_j^2$, porque girar los ejes no cambia los largos. En promedio, el primero da la suma de las varianzas y el segundo, $\sum\lambda_j$.
:::cuenta Tres bienes
Cada pregunta estandarizada tiene varianza 1. En total son 3, y $1.82+0.78+0.40=3$.
:::
### 4. Varianza que se pierde
Al quedarte con $m$ componentes, reemplazas cada hogar por su sombra en ese plano. Lo que falta es $c_{m+1}^2+\dots+c_k^2$, y en promedio, la suma de esos $\lambda$. **Queda probado (c).**
:::usa proyeccion a
La sombra es el punto del plano más cercano.
:::
:::cuenta Un solo componente
Si te quedas con el primero, se pierden $0.78+0.40=1.18$ de 3: el 39 %.
:::

## Un ejemplo resuelto
Tres bienes: refrigeradora, internet y auto. Los tienen 60 %, 50 % y 20 % de los hogares. Las correlaciones, inventadas:
:::anota
$$S=\begin{pmatrix}1&\n{1}{0.6}&0.3\\0.6&1&0.3\\0.3&\n{2}{0.3}&\n{3}{1}\end{pmatrix}$$
1 arriba | refrigeradora e internet suelen ir juntos
2 abajo | el auto va menos con internet
3 abajo | cada bien consigo mismo
:::
1. **Valores propios:** 1.82, 0.78 y 0.40. Suman 3.
1. **El primero junta** $1.82/3=61\,\%$.
1. **Sus pesos:** $0.63$, $0.63$ y $0.46$. El auto pesa menos porque va menos con los otros dos.
1. **Estandarizar.** Tener refrigeradora es $(1-0.6)/0.490=0.82$, y no tenerla, $-1.22$. Internet: $1$ o $-1$. Auto: $2$ o $-0.5$.

| Hogar | Refrigeradora | Internet | Auto | Puntaje |
|---|---|---|---|---|
| 1 | no | no | no | −1.63 |
| 2 | sí | sí | no | 0.91 |
| 3 | sí | sí | sí | 2.06 |

El puntaje del hogar 2, sumando:
:::anota
$$\n{1}{0.628\cdot0.816}+\n{2}{0.628\cdot1}+\n{3}{0.460\cdot(-0.5)}=0.91$$
1 arriba | tiene refrigeradora
2 abajo | tiene internet
3 arriba | no tiene auto: resta
:::

Después se ordenan los hogares y se cortan en quintiles. El puntaje no tiene unidades: sirve para ordenar.

## Problemas
### Porcentaje del primer componente
Los valores propios de cinco preguntas estandarizadas son 2.5, 1, 0.7, 0.5 y 0.3. ¿Qué porcentaje junta el primero?
:::respuesta 50 %
Correcto.
:::
:::si 2.5
Divide entre el total.
:::
:::pista
Suman 5.
:::
:::solución
$2.5/5=50\,\%$.
:::
### Correlaciones iguales
Cuatro preguntas tienen correlación de 0.4 entre todas. El primer valor propio es $1+3\cdot0.4$. ¿Qué porcentaje junta?
:::respuesta 55 %
Correcto. Los pesos son iguales: es casi el promedio simple.
:::
:::si 40
El valor propio es 2.2, y se divide entre 4.
:::
:::pista
Con variables estandarizadas, ¿cuánto suman todos los valores propios?
:::
:::pista
$2.2/4$.
:::
:::solución
El primer valor propio es $1+3\cdot0.4=2.2$. Los cuatro suman 4, porque cada pregunta aporta 1. Junta $2.2/4=0.55$, el 55 %.
:::
### Puntaje de un hogar
Un hogar tiene internet, y no tiene refrigeradora ni auto. Con los pesos del ejemplo, ¿cuál es su puntaje?
:::respuesta -0.37 0.02
Correcto.
:::
:::si 0.63
Falta sumar lo que no tiene, que resta.
:::
:::pista
$0.63\cdot(-1.22)+0.63\cdot1+0.46\cdot(-0.5)$.
:::
:::solución
:::anota
$$\n{1}{-0.77}+\n{2}{0.63}\n{3}{-0.23}=-0.37$$
1 arriba | sin refrigeradora
2 abajo | con internet
3 arriba | sin auto
:::
:::
### Un bien que tienen casi todos
El 98 % de los hogares tiene electricidad. ¿Qué haces con esa variable?
:::opciones
- Sacarla del índice :: Correcto. Casi no diferencia, y al estandarizarla, no tenerla vale −7 y domina el puntaje.
- Darle más peso, porque es importante :: El método pesa lo que diferencia, no lo que importa.
- Dejarla, no cambia nada :: Estandarizada, un 2 % de hogares queda muy lejos del resto.
:::
:::pista
¿Cuánto vale "no tener" después de estandarizar?
:::
:::solución
Sacarla. Una guía del Programa Mundial de Alimentos usa como corte los bienes que tiene más de 95 % o menos de 5 %.
:::
### Hogares rurales en los quintiles pobres
Tu índice incluye agua por tubería, cable e internet. Casi todos los quintiles pobres son rurales. ¿Qué revisarías?
:::pista
¿El índice mide riqueza o vivir donde hay redes?
:::
:::solución
El primer componente puede estar midiendo urbanización. Un hogar rural con tierras y ganado queda abajo porque ahí no llegan las redes. Se revisa agregando bienes que diferencien en el campo, calculando el índice por separado en cada zona, o comparándolo con el gasto. Es una pregunta de validez, y la varianza no la responde.
:::

## Cuándo no vale
- **Se pensó para variables continuas.** Con bienes de sí o no funciona, pero las correlaciones quedan limitadas. Hay versiones que usan correlaciones policóricas.
- **La varianza no indica importancia.** El método ordena por cuánto diferencia a la gente.
- **Si se busca un concepto que causa las respuestas,** como la confianza, va el [[factorial|análisis factorial]].
- **No compara años ni países** si calculas pesos nuevos en cada uno.
- **En una encuesta con pesos,** las correlaciones se calculan con ellos.
- **Si solo hay distancias entre casos,** sin variables, está [[mapa-distancias]].

## En R
```r
S <- matrix(c(1, .6, .3, .6, 1, .3, .3, .3, 1), 3)
eigen(S)$values            # 1.82 0.78 0.40

# con datos: siempre scale. = TRUE si las unidades difieren
pc <- prcomp(bienes, scale. = TRUE)
summary(pc)
base$indice <- pc$x[, 1]   # revisa el signo: que más bienes sea más
```

## Para el informe
"El índice de riqueza es el primer componente principal de 14 bienes y servicios, estandarizados.
:::anota
Se excluyeron {1:los que tiene más de 95 % o menos de 5 %} de los hogares. {2:Reúne 31 % de la varianza.}"
1 arriba | casi no diferencian a nadie
2 abajo | lo que recoge un solo número de los 14
:::

## Dónde leerlo
- <a href="https://researchonline.lshtm.ac.uk/id/eprint/10851" target="_blank" rel="noreferrer">Vyas y Kumaranayake, 2006</a>, en inglés: cómo se arma un índice socioeconómico paso a paso.
- La <a href="https://docs.wfp.org/api/documents/WFP-0000022418/download" target="_blank" rel="noreferrer">guía del Programa Mundial de Alimentos</a>, en inglés, con los cortes de 95 % y 5 %.

## Explícalo sin mirar
1. Qué se maximiza, y por qué se fija el largo de los pesos.
1. Qué quiere decir que un componente junte 61 %.
1. Qué no indica ese porcentaje.
