---
en: cluster-robust standard errors, Moulton factor
simbolos: [CR, "ρ"]
alias: [errores agrupados, error estándar agrupado, clustered standard errors, cluster, conglomerado en regresión, factor de moulton, moulton, cluster robust, vce cluster, pocos grupos, wild bootstrap, cr2, asignación por aula]
preguntas: ["¿Por qué debo agrupar los errores por aula o manzana?", "¿Por qué variable agrupo los errores?"]
respuesta: "Si el programa se dio por aula, cada aula es casi un solo dato. El error agrupado suma primero dentro del aula y después compara aulas."
formula: |
  $$\n{1}{\text{factor}}=1+\n{2}{(B-1)}\,\n{3}{\rho_x}\,\n{4}{\rho}$$
  1 arriba | por cuánto se multiplica la varianza
  2 abajo | los compañeros de aula de cada alumno
  3 arriba | cuánto comparten $x$
  4 abajo | cuánto se parecen sus notas
  lee | el error crece con el tamaño del aula, y solo si los compañeros se parecen en las dos cosas.
figura: agrupados
calculadora: agrupados
apuesta:
  p: "Un programa se sortea entre 40 aulas de 25 alumnos y no sirve de nada. La correlación entre compañeros es 0.20. Con errores robustos sin agrupar, ¿cada cuánto dirás que sirve?"
  o: [El 42 % de las veces, El 5 %, El 10 %]
  x: "La varianza verdadera es 5.8 veces la que calcula el programa. Parece que tienes 1000 datos y tienes 172."
confunde:
  - [robusto, "**\"Con 40 aulas de 25 alumnos hay 1000 datos.\"** Es falso si el programa se dio por aula. Los compañeros se parecen, y la comparación es entre 40 aulas. El robusto solo admite dispersiones distintas. El agrupado admite también ese parecido."]
  - [deff, "Es el mismo efecto de diseño, con un factor más: cuánto se parece x dentro del grupo."]
---
## Notación
:::anota
$$\n{1}{\sum_g}\;\n{2}{\sum_{i\in g}}u_ie_i$$
1 arriba | y después recorre las aulas
2 abajo | primero suma a los alumnos del aula $g$
:::

- $g$ | **Un grupo:** aula, manzana, colegio. Hay $C$. | $40$ aulas
- $B$ | **Casos por grupo.** | $25$
- $u_i=x_i-\bar x$ | **La distancia de $x$ a su promedio.** |
- $\rho$ | **La correlación entre los $\varepsilon$ de dos casos del mismo grupo.** | $0.20$
- $\rho_x$ | **Cuánto se parece $x$ dentro del grupo.** $$\rho_x=\frac{\sum_g\sum_{i\ne j}u_iu_j}{(B-1)\sum u_i^2}$$ | $1$ si $x$ es igual en toda el aula
- $e_i$ | **El residuo** de la regresión. |

### Símbolos de fichas anteriores
- $\varepsilon_i$ | **El error del caso $i$:** lo que el modelo no explica. |
- $\sigma^2$ | **La varianza de los errores.** En (b), la misma para todos. |
- $b,\;\beta$ | **La pendiente calculada y la del modelo.** |
- $u_g$ | **El valor de $u$ en el grupo $g$,** cuando es igual para todos sus casos. |

## Definición y supuestos
1. $Y_i=\alpha+\beta x_i+\varepsilon_i$, con $E(\varepsilon_i)=0$.
1. Casos de grupos **distintos** no se correlacionan. Dentro del grupo puede haber cualquier correlación.
1. Hay muchos grupos. "Muchos" cuenta grupos, no personas.

Para la fórmula (b), además: todos los $\varepsilon$ tienen varianza $\sigma^2$, la correlación dentro es siempre $\rho$ y los grupos tienen el mismo tamaño $B$.

## Teorema
### a. Varianza con grupos
:::anota
$$V(b)=\frac{\sum_gV\bigl(\n{1}{\sum_{i\in g}u_i\varepsilon_i}\bigr)}{\n{2}{\bigl(\sum u_i^2\bigr)^2}}$$
1 arriba | un solo número por aula
2 abajo | lo mismo que en el error robusto
:::

El **error agrupado** cambia cada varianza por $\bigl(\sum_{i\in g}u_ie_i\bigr)^2$.
### b. Factor de aumento
:::anota
$$V(b)=\n{1}{\frac{\sigma^2}{\sum u_i^2}}\,\bigl[1+(B-1)\n{2}{\rho_x\rho}\bigr]$$
1 arriba | la fórmula común
2 abajo | si uno de los dos es cero, no crece
:::

### c. Dos casos extremos
Si $x$ es igual en todo el grupo, $\rho_x=1$. Si cada grupo tiene el mismo promedio de $x$, $\rho_x=-\tfrac1{B-1}$ y el factor es $1-\rho$.

## Demostración
**El plan.** Los compañeros de un aula se parecen, y por eso no se pueden sumar las varianzas alumno por alumno. Se suma primero dentro de cada aula, porque las aulas sí son independientes entre sí. Después se abre la varianza de un aula y se ve cuánto agrega el parecido. Los dos casos de (c) son los extremos de esa cuenta.

### 1. Suma por grupo
$b-\beta=\sum u_i\varepsilon_i/\sum u_i^2$. Ordena la suma de arriba por grupos:
:::anota
$$\sum u_i\varepsilon_i=\n{1}{\sum_{i\in\text{aula }1}u_i\varepsilon_i}+\n{2}{\sum_{i\in\text{aula }2}u_i\varepsilon_i}+\cdots$$
1 arriba | los compañeros van juntos, se parezcan o no
2 abajo | otra aula: no tiene relación con la primera
:::

La varianza de esa suma es la suma de varianzas. **Queda probado (a).**
:::usa robusto ficha
El paso 1 de allá. Aquí no se puede separar caso por caso, porque dentro del grupo hay covarianzas.
:::
:::cuenta Dos aulas de dos alumnos
En el aula 1, $u=-1$ y los errores son 2 y 1: suman $-3$. En el aula 2, $u=1$ y los errores son 0 y 4: suman 4. El total es 1.
:::
### 2. Varianza de un grupo
:::anota
$$\begin{aligned}V\Bigl(\sum_{i\in g}u_i\varepsilon_i\Bigr)&=\n{1}{\sigma^2\sum_{i\in g}u_i^2}\\&\quad+\n{2}{\rho\,\sigma^2\sum_{i\ne j}u_iu_j}\end{aligned}$$
1 arriba | cada alumno por su cuenta
2 abajo | cada alumno con cada compañero
:::

:::usa covarianza b
La varianza de una suma lleva una covarianza por cada pareja ordenada.
:::
:::cuenta Un aula de dos alumnos
Con $\sigma^2=1$ y $\rho=0.20$. Si los dos tienen $u=-1$: $2+0.20\cdot2=2.4$. Si uno tiene $-1$ y el otro 1: $2-0.20\cdot2=1.6$.
:::
### 3. Suma de los grupos
:::anota
$$\n{1}{\sigma^2\sum u_i^2}+\rho\,\sigma^2\,\n{2}{(B-1)\rho_x\sum u_i^2}$$
1 arriba | todos los alumnos de todas las aulas
2 abajo | todas las parejas, por la definición de $\rho_x$
:::

Saca factor común y divide entre $(\sum u_i^2)^2$. **Queda probado (b).**
:::cuenta Las dos aulas juntas
Con el mismo $u$ dentro de cada aula, $\rho_x=1$: $4+0.20\cdot1\cdot1\cdot4=4.8$, igual que $2.4+2.4$.
:::
### 4. Mismo valor en todo el grupo
Si $u_i=u_g$ para todos,
:::anota
$$\sum_{i\ne j}u_iu_j=\n{1}{B(B-1)}u_g^2=(B-1)\n{2}{\sum_{i\in g}u_i^2}$$
1 arriba | cada uno de los $B$ tiene $B-1$ compañeros
2 abajo | es $B$ veces $u_g^2$
:::

Entonces $\rho_x=1$: es el efecto de diseño de siempre.
:::cuenta 40 aulas de 25
$1+24\cdot0.20=5.8$. Los 1000 alumnos equivalen a $1000/5.8=172$.
:::
### 5. Mismo promedio en cada grupo
Si en cada grupo $\sum_{i\in g}u_i=0$, entonces

:::anota
$$\sum_{i\ne j}u_iu_j=\n{1}{0}-\n{2}{\sum_{i\in g}u_i^2}$$
1 arriba | la suma del aula, al cuadrado
2 abajo | menos cada alumno consigo mismo
:::

y $\rho_x=-\tfrac1{B-1}$. El factor queda en $1-\rho$: **menos que uno**. Esa es la ventaja de sortear dentro de cada aula. **Queda probado (c).**
:::usa entre-dentro ficha
Restar el promedio del grupo quita todo lo que el grupo comparte.
:::
:::cuenta La mitad de cada aula
Con dos alumnos, $u=-1$ y $u=1$: la suma de los productos es $-2$ y $\rho_x=-1$. El factor es $1-0.20=0.80$.
:::

## Un ejemplo resuelto
El mismo programa, con los mismos 1000 alumnos. La nota tiene desviación de 15 y la correlación en el aula es 0.20.

**Error común:**
:::anota
$$\frac{\n{1}{2\cdot15}}{\n{2}{\sqrt{1000}}}=\n{3}{0.95}$$
1 arriba | dos mitades, con desviación de 15
2 abajo | como si cada alumno fuera un dato aparte
3 arriba | puntos de la nota
:::

| Cómo se sorteó | Factor | Error verdadero |
|---|---|---|
| Aulas enteras | 5.8 | 2.28 |
| La mitad de cada aula | 0.8 | 0.85 |

:::anota
$$0.9487\cdot\n{1}{\sqrt{5.8}}=\n{2}{2.28}$$
1 arriba | aulas enteras de 25, con parecido de 0.20
2 abajo | más del doble de lo que dice el programa
:::

Una diferencia de 3 puntos es estadísticamente significativa con el primer cálculo ($3/0.95=3.2$) y no lo es si se sorteó por aulas ($3/2.28=1.3$).

**Variable de agrupación.** Se agrupa por la unidad que se sorteó. Si la encuesta sorteó manzanas, por manzana. Si el programa se dio por colegio, por colegio, aunque la muestra sea de aulas. Si las dos cosas pasaron, por la más grande.

## Problemas
### Correlación baja
Aulas de 25, programa por aula, correlación de 0.05. ¿Por cuánto se multiplica la varianza?
:::respuesta 2.2
Correcto. Con 0.05 ya anuncias el 19 % de las veces algo que no existe.
:::
:::si 1.05 vecinos
Falta multiplicar por los otros 24 compañeros.
:::
:::si 1.48 sin-raiz
Esa es la raíz: lo que crece el error estándar.
:::
:::pista
Cada alumno se parece a los otros de su aula. ¿Cuántos son esos otros?
:::
:::pista
$1+24\cdot0.05$.
:::
:::solución
$1+1.2=2.2$.
:::
### Variable que cambia dentro del aula
Ahora $x$ son las horas de estudio de cada alumno, con $\rho_x=0.10$. La correlación de la nota sigue en 0.20 y $B=25$. ¿Cuál es el factor?
:::respuesta 1.48
Correcto. Mucho menos que 5.8, porque $x$ varía dentro del aula.
:::
:::si 5.8
Ese es para algo que toda el aula comparte.
:::
:::pista
Los dos parecidos se multiplican.
:::
:::solución
$1+24\cdot0.10\cdot0.20=1.48$.
:::
### Más alumnos o más aulas
Con el programa por aula y $\rho=0.20$, tienes 40 aulas de 25. ¿Qué reduce más el error?
:::opciones
- Pasar a 80 aulas de 25 :: Correcto. La varianza baja a la mitad.
- Pasar a 40 aulas de 50 :: El factor sube a 10.8, y con el doble de alumnos la varianza baja solo 7 %.
- Da igual, son 2000 alumnos :: Cuenta con el factor en cada caso.
:::
:::pista
Compara factor dividido entre número de alumnos.
:::
:::solución
Al comienzo es $5.8/1000=0.0058$.
:::anota
$$\frac{\n{1}{5.8}}{2000}=0.0029\qquad\frac{\n{2}{10.8}}{2000}=0.0054$$
1 arriba | 80 aulas de 25: el mismo factor
2 arriba | 40 aulas de 50: el factor casi se duplica
:::
:::
### Programa en doce colegios
Tu programa se asignó entre 12 colegios. ¿Bastan los errores agrupados?
:::opciones
- No del todo: con tan pocos grupos se quedan cortos :: Correcto. Usa CR2 con sus grados de libertad, o una prueba por permutación de los colegios.
- Sí, si hay muchos alumnos por colegio :: El supuesto 3 cuenta grupos.
- Mejor no agrupar, porque son pocos :: El error queda todavía más chico de lo que debe.
:::
:::pista
¿Cuántas sumas de grupo estás promediando?
:::
:::solución
La primera. No hay un número fijo: según el caso, "pocos" va de menos de 20 a menos de 50.
:::
### Regresión con promedios por aula
$x$ es igual en toda el aula y las aulas tienen el mismo tamaño. Demuestra que la pendiente es la misma si usas solo el promedio de cada aula.
:::pista
Todos los alumnos de un aula comparten $x$.
:::
:::solución
Por la ficha de la recta, bastan los promedios de cada valor de $x$, con peso igual a su número de casos. Con aulas iguales, cada aula pesa lo mismo, y la recta con 40 promedios es la de los 1000 alumnos. Es una manera simple de respetar el diseño: analizas 40 datos.
:::

## Cuándo no vale
- **Donde no hay acuerdo.** Unos aconsejan agrupar por lo más grande, por prudencia. Otros responden que decide cómo se sorteó, y que agrupar de más agranda el error sin motivo. En encuestas por conglomerados las dos posturas llevan a lo mismo: la unidad que se sorteó primero.
- **Poner efectos fijos por aula no reemplaza agrupar,** si lo que comparan los compañeros no es solo un nivel común.
- **Grupos de tamaños muy distintos** se comportan como si fueran menos.
- **Si los grupos vecinos también se parecen,** agrupar por distrito no basta. Mira [[regresion-espacial|la regresión con datos de zonas]].
- **Un solo lugar con programa.** El error sale demasiado chico, aunque haya cien de comparación: ve [[pocos-tratados|pocos lugares con programa]].
- **La variable es del grupo y hay pocos grupos.** Los errores agrupados también fallan ahí: [[pocos-grupos]].

## En R
```r
library(estimatr)
# datos inventados: seis aulas de cuatro alumnos
aulas <- data.frame(aula = rep(1:6, each = 4), programa = rep(c(1, 0), each = 12),
  nota = c(14, 15, 13, 16,  12, 11, 13, 12,  16, 17, 15, 14,
           11, 12, 10, 13,  13, 14, 12, 13,  10, 11, 9, 12))
m <- lm_robust(nota ~ programa, data = aulas, clusters = aula)     # CR2
round(summary(m)$coefficients["programa", ], 2)
```

:::salida R 4.3.3 y estimatr 1.0.2
  Estimate {2:Std. Error}    t value   {3:Pr(>|t|)}   CI Lower   CI Upper   {4:DF}
      {1:2.33}       {2:1.27}       1.84       {3:0.14}      -1.19       5.86 {4:4.00}
1 abajo | la diferencia de notas con el programa
2 arriba | el error estándar, agrupado por aula
3 abajo | valor p: con estas aulas no se descarta el azar
4 arriba | grados de libertad: cuentan las aulas
:::

Sin `clusters = aula`, R contaría 24 alumnos sueltos y el error estándar bajaría a 0.69. El valor p pasaría a 0.003 con los mismos datos.

Con pesos y estratos, el mismo cuidado se le pide a `survey`:

```r
library(survey)
# nest = TRUE si la numeración se repite entre estratos
d <- svydesign(ids = ~manzana, strata = ~estrato, weights = ~w,
               nest = TRUE, data = base)
svyglm(gasto ~ programa, design = d)
```

## Para el informe
:::anota
"{1:El programa se asignó por aula}. Los errores estándar están {2:agrupados por aula} (40 aulas, CR2)."
1 arriba | la unidad que se sorteó
2 abajo | la misma unidad
:::

## De vuelta a Lohr
- @lohr(11.2) llega al mismo error desde el diseño: suma por conglomerado y compara conglomerados.
- @lohr(5.2) es donde nace el factor $1+(B-1)\rho$.

## Explícalo sin mirar
1. Qué se suma primero en el error agrupado y por qué.
1. Los dos parecidos que tienen que juntarse para que el error crezca.
1. Por qué sortear dentro del aula reduce el error.
1. En tu última base, cuál era la unidad que se sorteó.
