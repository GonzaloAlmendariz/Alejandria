---
en: period life table, life expectancy
simbolos: ["e₀", "l_x", "q_x"]
alias: [esperanza de vida, tabla de mortalidad, tabla de vida, esperanza de vida al nacer, probabilidad de morir, life table, life expectancy]
preguntas: ["¿Qué quiere decir que la esperanza de vida es 74 años?", "¿Cómo se calcula la esperanza de vida?"]
respuesta: "Se toma un grupo inventado y se le aplica, edad por edad, la mortalidad de este año. La esperanza de vida es lo que viviría en promedio."
formula: |
  $$e_0=\frac{\n{1}{\sum_xL_x}}{\n{2}{l_0}}$$
  1 arriba | todos los años que vive el grupo
  2 abajo | cuántos nacieron
  lee | la esperanza de vida al nacer es la suma de los años vividos entre los que nacieron.
figura: tabla-vida
apuesta:
  p: "La esperanza de vida al nacer es de 74 años. ¿Cuánto más vive, en promedio, alguien que ya cumplió 60?"
  o: ["Bastante más de 14 años", "14 años", "Menos de 14 años"]
  x: "Los 74 incluyen a quienes murieron de niños o de jóvenes. Quien llegó a 60 ya pasó por esos riesgos."
confunde:
  - [supervivencia, "**\"Quien nace hoy va a vivir 74 años.\"** Es falso por dos razones. Es un promedio, y supone que la mortalidad de este año se queda igual durante toda su vida. Si sigue bajando, vivirá más."]
  - [esperanza, "Es una esperanza de verdad: el promedio de los años vividos. La edad más frecuente de muerte suele ser mayor."]
---
## Notación
En las cuatro casas nació una persona en cada una. Vivieron 1, 3, 4 y 8 años.
- $x$ | **La edad al empezar un tramo.** | $0$
- $n$ | **El ancho del tramo,** en años. | $2$
- $l_x$ | **Cuántos llegan** vivos a la edad $x$. | $l_0=4$, $l_2=3$
- $d_x$ | **Cuántos mueren** en el tramo. | $1$
- $a_x$ | **Lo que viven dentro del tramo** los que mueren en él, en promedio. | $1$ año
- $L_x$ | **Los años vividos** en el tramo por todo el grupo. | $3\cdot2+1=7$
- $m_x$ | **La tasa de mortalidad:** muertes entre años vividos. | $1/7$
- $q_x$ | **La probabilidad de morir** en el tramo, si se llegó a él. | $1/4$
- $T_x$ | **Los años vividos** desde la edad $x$ hasta que muere el último. | $T_0=16$
- $e_x$ | **La esperanza de vida** a la edad $x$: los años que faltan, en promedio. | $e_0=4$

## Definición y supuestos
Nadie espera 90 años a que muera una generación. La **tabla de periodo** usa las tasas de este año en todas las edades y las aplica, una tras otra, a 100 000 nacimientos inventados.

Se supone que:
1. Las tasas $m_x$ están bien medidas: muertes registradas y población de cada edad.
1. Esas tasas no cambian mientras vive el grupo. **No es un pronóstico.**
1. En el último tramo, abierto, mueren todos: $q=1$ y $L=l/m$.

## Teorema
### a. De la tasa a la probabilidad
:::anota
$$q_x=\frac{n\,m_x}{1+\n{1}{(n-a_x)}\,m_x}$$
1 abajo | años que pierde del tramo quien muere en él
:::
### b. Esperanza de vida
:::anota
$$e_x=\frac{\n{1}{T_x}}{l_x},\qquad T_x=\n{2}{L_x+L_{x+n}+\dots}$$
1 arriba | años vividos desde esa edad
2 abajo | todos los tramos que siguen
:::
### c. Una población que no cambia
Si cada año nacen $l_0$ personas y la mortalidad es siempre la misma:
:::anota
$$\frac{\text{muertes de un año}}{\text{población}}=\frac{1}{\n{1}{e_0}}$$
1 abajo | la misma esperanza de vida
:::

## Demostración
**El plan.** (a) cuenta los años vividos en un tramo de dos formas y despeja. (b) es un promedio: los años de cada persona, sumados por tramos en lugar de por persona. Para (c) se mira la misma tabla de costado: los $L_x$ también son la cantidad de gente viva de cada edad.

### 1. Años vividos en un tramo
Todo pasa en un mismo tramo, así que se escribe $l$, $d$, $a$ y $m$ sin la edad. Los que pasan aportan $n$ años; los que mueren, $a$:
:::anota
$$L=n\n{1}{(l-d)}+a\n{2}{d}=nl-(n-a)d$$
1 arriba | los que llegan al tramo siguiente
2 abajo | los que mueren en este
:::

La tasa es $m=d/L$, así que $d=m[nl-(n-a)d]$. Se juntan las $d$:
:::anota
$$d\,[1+(n-a)m]=nml\ \Rightarrow\ \n{1}{\frac dl}=\frac{nm}{1+(n-a)m}$$
1 arriba | eso es $q$
:::

**Queda probado (a).**
:::usa condicional
$q$ es una probabilidad condicional: morir en el tramo, dado que se llegó a él.
:::
:::casas
Entre 0 y 2 años, $m=1/7$: $q=\dfrac{2/7}{1+1/7}=\dfrac28=\dfrac14$. Murió una de cuatro.
:::
### 2. Sumar por tramos
La vida de cada persona es la suma de lo que vivió en cada tramo. Sumar primero dentro de cada persona o primero dentro de cada tramo da el mismo total. El promedio es ese total entre los que empezaron. **Queda probado (b).**
:::usa sumatorias
Una tabla suma lo mismo por filas que por columnas.
:::
:::casas
Por persona: $1+3+4+8=16$. Por tramos de dos años: $7+5+2+2=16$. Entre 4 personas, 4 años.
:::
### 3. La tabla como población
Si cada año nacen $l_0$, los que hoy tienen entre $x$ y $x+n$ años son los que quedan de los nacidos en esos años: justo $L_x$. La población total es $T_0$. Como no crece ni baja, las muertes de un año son tantas como los nacimientos, $l_0$. El cociente es $l_0/T_0=1/e_0$. **Queda probado (c).**
:::casas
Cada año nacen 4 y mueren 4. Viven 16 a la vez. La tasa es $4/16=1/4$, y $e_0=4$.
:::

## Un ejemplo resuelto
Con tasas inventadas y cinco tramos:

| Edad | $m_x$ | $q_x$ | $l_x$ | $L_x$ | $e_x$ |
|:--|--:|--:|--:|--:|--:|
| 0 | 0.0120 | 0.0119 | 100 000 | 98 932 | 74.1 |
| 1 a 14 | 0.0005 | 0.0070 | 98 813 | 1 378 555 | 74.0 |
| 15 a 59 | 0.0030 | 0.1265 | 98 124 | 4 136 355 | 60.5 |
| 60 a 79 | 0.0250 | 0.4000 | 85 714 | 1 371 432 | 21.0 |
| 80 o más | 0.1200 | 1 | 51 429 | 428 572 | 8.3 |

:::anota
$$e_0=\frac{\n{1}{7\,413\,846}}{100\,000}=74.1,\qquad e_{60}=\frac{\n{2}{1\,800\,004}}{85\,714}=21.0$$
1 arriba | suma de toda la columna $L_x$
2 abajo | solo los dos últimos tramos
:::

Quien llega a 60 vive hasta los 81 en promedio, no hasta los 74.

**Las edades no pesan igual.** Si la mortalidad del primer año subiera de 12 a 60 por mil, la esperanza bajaría a 70.8. Si la de 60 a 79 bajara a la mitad, subiría a 76.9.

## Problemas
### Probabilidad desde la tasa
En un tramo de 5 años la tasa de mortalidad es 0.02 por año, y los que mueren viven en promedio 2.5 años del tramo. ¿Qué parte muere en él?
:::respuesta 0.095 0.0006
Correcto.
:::
:::si 0.10
Multiplicaste la tasa por los años. Falta descontar lo que ya no vivieron los que murieron.
:::
:::pista
$0.10/(1+2.5\times0.02)$.
:::
:::solución
$0.10/1.05=0.095$. Con tasas altas la diferencia crece: el producto puede pasar de 1, y una probabilidad no.
:::
### Edad promedio al morir
En una tabla, $T_{65}=1\,440\,000$ y $l_{65}=80\,000$. ¿Hasta qué edad vive en promedio quien llega a los 65?
:::respuesta 83
Correcto.
:::
:::si 18
Esos son los años que faltan. La pregunta es por la edad.
:::
:::pista
$e_{65}=1\,440\,000/80\,000$.
:::
:::solución
$e_{65}=18$, y $65+18=83$. Para calcular pensiones se usa este número, no la esperanza al nacer.
:::
### Esperanza de vida en una pandemia
En 2020 murió más gente y la esperanza de vida de un país bajó 3 años. ¿Quiere decir que los nacidos en 2020 van a vivir 3 años menos?
:::opciones
- No: sería así solo si cada año de su vida fuera como 2020 :: Correcto. Una tabla de periodo resume un año, no una generación.
- Sí, es lo que dice la cifra :: La cifra aplica las tasas de 2020 a todas las edades. Nadie vive toda su vida en 2020.
- No, porque la pandemia afectó a los mayores :: Las edades afectadas cambian cuánto baja. No cambian qué significa.
:::
:::pista
¿Con las tasas de qué año se arma la tabla?
:::
:::solución
La esperanza de periodo mide las condiciones de un año. Para una generación se necesita una tabla de cohorte, con las tasas que esa gente va encontrando. Incluye supuestos sobre el futuro.
:::
### Tasa bruta de una población estable
En una población que no crece y no recibe a nadie, la esperanza de vida es 80 años. ¿Cuántas personas mueren al año por cada mil?
:::respuesta 12.5
Correcto.
:::
:::si 80
Esa es la esperanza. La tasa es su inversa.
:::
:::pista
Resultado (c).
:::
:::solución
$1000/80=12.5$. Un país joven con esperanza de 74 puede tener una tasa de 6 por mil. Es más baja por sus edades y no por vivir más. Por eso la tasa bruta no sirve para comparar mortalidad.
:::
### De una edad a la siguiente
Demuestra que $e_x=\dfrac{L_x+l_{x+n}\,e_{x+n}}{l_x}$ y explica con palabras qué dice.
:::pista
Parte $T_x$ en el primer tramo y todo lo demás.
:::
:::solución
$T_x=L_x+T_{x+n}$, y por (b) $T_{x+n}=l_{x+n}\,e_{x+n}$. Se divide entre $l_x$. Los años que faltan son los que se viven en este tramo más los que faltan después, contados solo por los que pasan. En la tabla, al nacer: $(98\,932+98\,813\times74.0)/100\,000=74.1$.
:::

## Cuándo no vale
- **Si faltan muertes por registrar,** la esperanza sale demasiado alta. Pasa sobre todo con recién nacidos y en zonas rurales.
- **En lugares chicos,** con pocas muertes por edad, cambia mucho de un año a otro. Se juntan años o distritos.
- **Las edades muy altas son poco confiables:** hay poca gente y muchas edades mal declaradas.
- **No dice cómo se viven esos años.** Hay medidas de años con buena salud que cruzan esta tabla con una encuesta.

## En R
```r
n <- c(1, 14, 45, 20, NA); m <- c(.012, .0005, .003, .025, .12); a <- c(.1, 7, 22.5, 10, NA)
q <- n * m / (1 + (n - a) * m); q[5] <- 1
l <- 1e5 * cumprod(c(1, 1 - q[-5])); d <- l * q
L <- n * (l - d) + a * d; L[5] <- l[5] / m[5]
round(rev(cumsum(rev(L))) / l, 1)              # 74.1 74.0 60.5 21.0 8.3
```

## Para el informe
"Con la mortalidad de 2024, la esperanza de vida al nacer sería de 74.1 años, y a los 60, de 21.0 años más. Son valores de periodo: suponen que las tasas de ese año se mantienen durante toda la vida."

## Dónde leerlo
<a href="https://grodri.github.io/demography/periodlt" target="_blank" rel="noreferrer">Period Life Tables</a>, de Germán Rodríguez, en inglés, con el código en R y el tratamiento del primer tramo y del último. Sobre cómo leerla, la <a href="https://www.ons.gov.uk/peoplepopulationandcommunity/healthandsocialcare/healthandlifeexpectancies/methodologies/guidetointerpretingpastandprojectedperiodandcohortlifetables" target="_blank" rel="noreferrer">guía de la oficina de estadística del Reino Unido</a> compara periodo y cohorte.

## Explícalo sin mirar
1. Qué grupo se usa y qué se le aplica.
1. Por qué quien llega a 60 vive más de lo que dice la esperanza al nacer.
1. Por qué no es un pronóstico.
1. Cómo se pasa de una tasa a una probabilidad.
:::modelo Por qué no es un pronóstico.
La tabla toma la mortalidad de un solo año y se la aplica a un grupo inventado durante toda su vida: a los 40 usa la tasa que tienen hoy los de 40. Una persona que nace hoy tendrá 40 dentro de cuarenta años, con otra medicina y otros riesgos. Si la mortalidad sigue bajando, vivirá más de lo que dice la cifra. Por eso resume cómo está un país este año y no cuánto va a vivir alguien.
- Usa las tasas de un solo año.
- Supone que no cambian.
- Describe un año, no una generación.
falta | Decir que es la edad a la que muere la mayoría.
:::
