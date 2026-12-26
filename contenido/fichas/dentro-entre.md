---
en: within and between effects, contextual effect, Mundlak
simbolos: ["b_d", "b_e", "S_d"]
alias: [efecto dentro, efecto entre, efecto contextual, efecto contexto, mundlak, within between, híbrido, promedio del grupo como variable, efectos fijos o aleatorios, hausman, modelo dentro y entre]
preguntas: ["¿Efectos fijos o aleatorios?", "Las escuelas con más horas sacan más. ¿Un alumno con más horas también?"]
respuesta: "Una misma variable puede tener un efecto dentro de los grupos y otro entre ellos. La regresión simple los mezcla en un promedio que no contesta ninguna pregunta."
formula: |
  $$b=\frac{\n{1}{S_d}\,b_d+\n{2}{S_e}\,b_e}{S_d+S_e}$$
  1 abajo | cuánto varía $x$ dentro de los grupos
  2 arriba | cuánto varía $x$ entre los grupos
  lee | be es el promedio de be de y be e, con pesos ese de y ese e.
figura: dentro-entre
apuesta:
  p: "Dentro de cada barrio, más distancia al mercado va con menos gasto. Los barrios lejanos gastan más. ¿Qué signo da la regresión simple?"
  o: ["Depende de cuánto varía la distancia dentro y entre barrios", "Negativo", "Positivo"]
  x: "Es un promedio de los dos efectos. Gana el que tiene más variación detrás."
confunde:
  - [entre-dentro, "Ahí se parte la varianza de una variable. Aquí se parte el efecto de una sobre otra."]
  - [falacia-ecologica, "**\"Las regiones con más migrantes votan más por X, así que los migrantes votan por X.\"** Es usar el efecto entre grupos como si fuera el de dentro."]
  - [panel, "Los efectos fijos se quedan solo con el efecto dentro. Aquí se estiman los dos."]
---
## Notación
Cuatro casas, dos en cada barrio. $x$ es la distancia al mercado, en cuadras, e $y$ es el gasto semanal, en decenas de soles.

| Barrio | Casa | Distancia, $x$ | Gasto, $y$ |
|:--|--:|--:|--:|
| Norte | 1 | 1 | 5 |
| Norte | 2 | 3 | 3 |
| Sur | 3 | 5 | 13 |
| Sur | 4 | 7 | 11 |

- $x,\;y$ | **La distancia y el gasto** de cada casa. |
- $\bar x_g,\;\bar y_g$ | **Los promedios del barrio.** | $2$ y $6$ cuadras
- $b_d$ | **El efecto dentro:** cuánto cambia $y$ entre dos casas del mismo barrio. | $-1$
- $b_e$ | **El efecto entre:** cuánto cambia el promedio de un barrio a otro. | $2$
- $S_d,\;S_e$ | **Cuánto varía $x$** dentro de los barrios y entre ellos, en cuadrados. | $4$ y $16$
- $b$ | **El coeficiente de la regresión simple,** sin mirar los barrios. | $1.4$

### Símbolos de fichas anteriores
- $\sum$ | **Una suma** sobre todas las casas. |

## Definición y supuestos
Cada $x$ se parte en dos: el promedio de su barrio y lo que se aparta de él.
:::anota
$$x-\bar x=\n{1}{(x-\bar x_g)}+\n{2}{(\bar x_g-\bar x)}$$
1 abajo | parte de dentro
2 arriba | parte de entre
:::
El efecto dentro es la pendiente que usa solo la primera parte. El efecto entre es la pendiente de los promedios.

Se supone que:
1. La relación es una recta en cada nivel, con la misma pendiente en todos los grupos.
1. Los grupos se conocen y hay variación de $x$ dentro y entre ellos.

No se supone ninguna causa. Las dos pendientes pueden tener sesgos, y casi siempre distintos.

## Teorema
### a. La mezcla
$$b=\frac{S_d\,b_d+S_e\,b_e}{S_d+S_e}$$
### b. Agregar el promedio del grupo
Si se agrega $\bar x_g$ como otra variable, el coeficiente de $x$ es $b_d$, y el de $\bar x_g$ es $b_e-b_d$.
### c. Cuándo la mezcla no importa
$b=b_d=b_e$ si los dos efectos son iguales.

## Demostración
**El plan.** El coeficiente es una suma de productos dividida entre una suma de cuadrados. Las dos sumas se parten en dentro y entre, porque las dos partes no se mezclan.

### 1. Partir las sumas
El coeficiente simple es $\sum(x-\bar x)(y-\bar y)\big/\sum(x-\bar x)^2$. Al partir $x$ y $y$, los productos cruzados suman cero en cada grupo, porque los apartamientos del promedio suman cero. Queda
:::anota
$$b=\frac{\n{1}{\sum(x-\bar x_g)(y-\bar y_g)}+\n{2}{\sum(\bar x_g-\bar x)(\bar y_g-\bar y)}}{S_d+S_e}$$
1 arriba | es $S_d$ por $b_d$
2 abajo | es $S_e$ por $b_e$
:::
**Queda probado (a).**
:::usa recta
La pendiente es la suma de productos entre la suma de cuadrados.
:::
:::casas
Dentro: $S_d=1+1+1+1=4$ y $b_d=-1$. Entre: los promedios se apartan 2 cuadras en las cuatro casas, $S_e=16$, y $b_e=(12-4)/(6-2)=2$. La mezcla es $(4\cdot(-1)+16\cdot2)/20=1.4$.
:::
### 2. Una variable más
El modelo que se ajusta a la vez es $b_d(x-\bar x_g)+b_e\,\bar x_g$. Cada parte lleva su propio efecto, y como no se mezclan, uno no cambia al otro. Se abre el paréntesis:
$$b_d\,x+(b_e-b_d)\,\bar x_g$$
**Queda probado (b).**
:::casas
Con la distancia de la casa y la del barrio, los coeficientes son $-1$ y $2-(-1)=3$.
:::
### 3. Dos efectos iguales
Si $b_d=b_e$, sale de factor común en (a) y los pesos se cancelan. **Queda probado (c).**
:::casas
Aquí no pasa: $-1$ y $2$ ni siquiera tienen el mismo signo. El 1.4 no describe a ninguna casa ni a ningún barrio.
:::

## Un ejemplo resuelto
En 80 escuelas se pregunta a cada alumno cuántas horas estudia en casa por semana. Son datos inventados. Dentro de una escuela, cada hora va con 3 puntos más de nota. Entre escuelas, un promedio de una hora más va con 8 puntos más.

Las horas varían más dentro que entre: $S_d=6000$ y $S_e=2000$.
:::anota
$$b=\frac{\n{1}{6000\cdot3}+\n{2}{2000\cdot8}}{8000}=4.25$$
1 arriba | dentro de las escuelas
2 abajo | entre escuelas
:::

| Pregunta | Número que la contesta |
|:--|--:|
| Dos compañeros de la misma escuela, uno estudia una hora más | 3 |
| Dos escuelas, en una se estudia una hora más en promedio | 8 |
| Ninguna de las dos | 4.25 |

**La diferencia, 5 puntos, es el efecto del contexto.** Dos alumnos que estudian lo mismo, en escuelas con una hora de distancia en el promedio, se llevan 5 puntos. Puede ser el ambiente, o que a esas escuelas van familias con más recursos.

## Problemas
### La mezcla
Dentro de los distritos, el efecto es 2, y entre distritos, 10. La variación dentro es 300 y entre, 100. ¿Cuánto da la regresión simple?
:::respuesta 4 0.05
Correcto.
:::
:::si 6
Promediaste 2 y 10 sin pesos. Dentro hay el triple de variación.
:::
:::si 8
Pusiste los pesos al revés.
:::
:::pista
$(300\cdot2+100\cdot10)/400$.
:::
:::solución
$(600+1000)/400=4$.
:::
### Leer la salida
Un modelo con el ingreso del hogar y el ingreso promedio del barrio da coeficientes 0.4 y 0.9. ¿Cuánto es el efecto entre barrios?
:::respuesta 1.3 0.01
Correcto.
:::
:::si 0.9
Ese es el del contexto: entre menos dentro. Falta sumar el efecto dentro.
:::
:::si 0.5
Restaste. El 0.9 ya es la diferencia entre los dos efectos.
:::
:::pista
$b_e-b_d=0.9$ y $b_d=0.4$.
:::
:::solución
$0.9+0.4=1.3$.
:::
### Fijos o aleatorios
Un equipo discute si usar efectos fijos o aleatorios para el efecto de las horas de estudio. ¿Qué propones?
:::opciones
- Un modelo con la variable y su promedio por escuela :: Correcto. Da el mismo efecto dentro que los fijos, y además el de entre.
- Efectos fijos siempre :: Dan bien el efecto dentro. No dicen nada de lo que cambia solo entre escuelas.
- Lo que diga la prueba de Hausman :: La prueba dice si los dos efectos difieren. Con el promedio en el modelo se ven los dos y no hay que elegir.
:::
:::pista
¿Qué da la parte (b)?
:::
:::solución
Se estima un modelo de [[multinivel]] con $x$ y $\bar x_g$. Si los dos efectos salen parecidos, se puede informar uno solo.
:::
### Del barrio a la casa
Con las cuatro casas, alguien concluye: "vivir más lejos del mercado aumenta el gasto". ¿Qué número usó y qué número debía usar?
:::opciones
- Usó el de entre, 2, o la mezcla, 1.4. Debía usar el de dentro, $-1$ :: Correcto. La frase habla de una casa que se aleja, no de comparar barrios.
- Usó el de dentro, y está bien :: El de dentro es negativo: dentro de un barrio, más lejos va con menos gasto.
- Debía usar el promedio de los dos :: Ese promedio no contesta sobre casas ni sobre barrios.
:::
:::pista
¿La frase compara casas de un barrio, o barrios?
:::
:::solución
Aun el $-1$ es una comparación entre casas distintas. Para decir "aumenta" o "baja" hace falta además un argumento causal.
:::
### Efectos iguales
Demuestra que si el coeficiente de $\bar x_g$ es cero, la regresión simple da el efecto dentro.
:::pista
Usa (b) y después (c).
:::
:::solución
Por (b), ese coeficiente es $b_e-b_d$. Si es cero, $b_e=b_d$, y por (c) la regresión simple da ese mismo número. Es lo que revisa la prueba de Hausman.
:::

## Cuándo no vale
- **Con pocos alumnos por escuela,** el promedio observado es una mala medida del ambiente, y el efecto de entre sale achicado.
- **El efecto dentro tampoco es causal por sí solo.** Borra lo que comparte la escuela, no lo que distingue a un alumno de otro.
- **Con pocos grupos,** el efecto entre es muy impreciso. Con 8 regiones hay 8 datos, aunque haya miles de personas.
- **El error estándar** necesita tener en cuenta los grupos: [[agrupados]].
- **Falta decidir cómo escribir la variable en el modelo.** Las tres formas y lo que significa cada coeficiente están en [[centrar-variable]].

## En R
```r
d <- data.frame(g = c(1, 1, 2, 2), x = c(1, 3, 5, 7), y = c(5, 3, 13, 11))
d$xg <- ave(d$x, d$g)
coef(lm(y ~ x, d))[2]                                # 1.4, la mezcla
coef(lm(y ~ x + xg, d))[2:3]                         # -1 y 3
coef(lm(y ~ x + factor(g), d))[2]                    # -1, con efectos fijos
# con muchos grupos: lme4::lmer(y ~ x + xg + (1 | g), data = base)
```

## Para el informe
"Dentro de una misma escuela, una hora más de estudio va con 3 puntos más de nota. Entre escuelas la diferencia es mayor, 8 puntos, y refleja también en qué se distinguen esas escuelas."

## Dónde leerlo
<a href="https://pages.stern.nyu.edu/~wgreene/Econometrics/Bell-Jones-Fixed-vs-Random-Sept-2013.pdf" target="_blank" rel="noreferrer">Bell y Jones</a> explican por qué conviene estimar los dos efectos en lugar de elegir entre fijos y aleatorios, y rehacen un estudio sobre democracia y aranceles que cambia de conclusión. En inglés.

## Explícalo sin mirar
1. Las dos partes en que se separa una variable.
1. Qué mezcla la regresión simple y con qué pesos.
1. Qué quiere decir el coeficiente del promedio del grupo.
1. Un ejemplo con signos opuestos.
:::modelo Qué mezcla la regresión simple y con qué pesos.
Mezcla el efecto entre personas del mismo grupo y el efecto entre grupos. Cada uno pesa según cuánto varía la variable en ese nivel. Si casi toda la variación está entre barrios, el número se parece al de los barrios.
- Hay dos efectos y pueden tener signo distinto.
- Los pesos son la variación de $x$ dentro y entre.
- El resultado no contesta la pregunta de nadie.
falta | Decir que los efectos fijos "corrigen" la regresión sin decir que cambian la pregunta.
:::
