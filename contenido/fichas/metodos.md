---
en: identification strategies, choosing a design
simbolos: [ATT, B]
alias: [qué método usar, elegir método, elegir el diseño, estrategia de identificación, cuasiexperimento, cuasi-experimental, evaluación sin sorteo, comparar métodos de evaluación, supuestos de cada método]
preguntas: ["¿Qué método de evaluación uso si no hubo sorteo?", "¿Qué supone cada método?"]
respuesta: "Pregunta por qué unos entraron y otros no. La respuesta te dice qué método sirve y qué hay que suponer para usarlo."
formula: |
  $$\n{1}{\text{lo que ves}}=\n{2}{\text{ATT}}+\n{3}{B}$$
  1 arriba | los que recibieron menos los que no
  2 abajo | el efecto en quienes recibieron
  3 arriba | lo distintos que ya eran
  lee | la diferencia que ves es el efecto en quienes recibieron más lo distintos que ya eran.
figura: metodos
ejercicios: [c10-metodo-21]
apuesta:
  p: "Una beca se dio a quienes sacaron 14 o más. Tienes la nota exacta de todos. ¿Con quién comparas?"
  o: [Con quienes sacaron 13 y algo, Con todos los que no la recibieron, Con becarios de otro año]
  x: "Quien sacó 13.9 y quien sacó 14.1 se parecen en casi todo. Es una regresión discontinua."
confunde:
  - [sesgo-seleccion, "**\"El método más elaborado es el mejor.\"** Es falso. El que sirve depende de por qué unos entraron y otros no. El sesgo es el mismo de la otra ficha, y cada método tiene una manera distinta de quitarlo."]
  - [causas, "El dibujo de las causas es el primer paso para elegir."]
---
## Notación
Una barra vertical dentro de un promedio quiere decir "solo entre":
:::anota
$$\n{1}{E}[\,\n{2}{Y(0)}\mid \n{3}{D=1}\,]$$
1 arriba | el promedio
2 abajo | de cómo les iría sin programa
3 arriba | solo entre quienes lo recibieron
:::

- $D_i$ | **Vale 1 si $i$ recibió el programa.** |
- $Y_i(1),\;Y_i(0)$ | **Lo que le pasaría con él y sin él.** |
- $\text{ATT}$ | **El efecto en quienes lo recibieron.** $$E[Y(1)-Y(0)\mid D=1]$$ | $3$
- $B$ | **El sesgo de selección.** $$E[Y(0)\mid D=1]-E[Y(0)\mid D=0]$$ | $-15$
- $X_i$ | **Lo que mediste** antes del programa. |
- $R_i,\;c$ | **Un puntaje y su corte.** | nota y $14$
- $x$ | **Un valor de lo que mediste.** $B(x)$ es el sesgo entre quienes tienen ese valor. |
- $B_{\text{antes}},\;B_{\text{desp}}$ | **El sesgo antes del programa y después.** |
- $h$ | **Cuánto te alejas del corte** a cada lado. |

## Definición y supuestos
Todos los métodos buscan lo mismo: una comparación donde $B$ sea cero, o se pueda restar. Cambia **qué hay que suponer**.

| Método | Qué hace falta | Supuesto |
|---|---|---|
| Sorteo | Sortear | Que se respetó y que no hay derrames |
| Doble resta | Antes y después, dos grupos | Que habrían cambiado igual |
| Discontinuidad | Un puntaje con corte | Que nadie manipula su puntaje |
| Instrumento | Algo que aumente la participación | Que solo actúa por esa vía |
| Emparejar o ponderar | Variables previas | Que mediste todo lo que importa |

## Teorema
### a. Diferencia observada
:::anota
$$\begin{aligned}&\n{1}{E[Y\mid D=1]-E[Y\mid D=0]}\\&\quad=\n{2}{\text{ATT}}+\n{3}{B}\end{aligned}$$
1 arriba | la diferencia simple
2 abajo | el efecto
3 abajo | el sesgo
:::
### b. Sesgo en cada método
- **Sorteo:** $B=0$.
- **Doble resta:** $B$ es el mismo antes y después.
- **Ponderar:** $B(x)=0$ dentro de cada valor $x$.
- **Discontinuidad:** $B$ se hace cero al acercarse al corte.
### c. ATT por grupos comparables
Cuando $B(x)=0$ para todo $x$,
:::anota
$$\begin{aligned}\text{ATT}&=\n{1}{\sum_x}\n{2}{P(x\mid D=1)}\\&\qquad\times\bigl[\n{3}{\bar Y_1(x)-\bar Y_0(x)}\bigr]\end{aligned}$$
1 arriba | suma grupo por grupo de parecidos
2 arriba | qué parte de los que recibieron son así
3 abajo | la diferencia dentro del grupo
:::

## Demostración
**El plan.** Todos los métodos parten de la misma igualdad: lo que se ve es el efecto más un sesgo $B$. Se prueba una sola vez, al sumar y restar el contrafactual. Después se toma cada método y se mira qué supone para que $B$ sea cero o se cancele.

### 1. Identidad
$E[Y\mid D=1]=E[Y(1)\mid D=1]$ y $E[Y\mid D=0]=E[Y(0)\mid D=0]$. Suma y resta $E[Y(0)\mid D=1]$:
:::anota
$$\begin{aligned}&\n{1}{E[Y(1)\mid D=1]-E[Y(0)\mid D=1]}\\&\quad+\n{2}{E[Y(0)\mid D=1]-E[Y(0)\mid D=0]}\end{aligned}$$
1 arriba | las mismas personas, con y sin programa: el ATT
2 abajo | personas distintas, todas sin programa: $B$
:::
**Queda probado (a).** Esta igualdad vale siempre, sin supuestos.
:::usa sesgo-seleccion a
La misma cuenta, con cuatro casas.
:::
:::cuenta En el ejemplo
La diferencia que se ve es $3+(-15)=-12$. El programa ayuda, y a primera vista parece que perjudica.
:::
### 2. Sorteo
Si $D$ se sorteó, no guarda relación con $Y(0)$: los dos promedios de $B$ son iguales.
:::cuenta En el ejemplo
Con sorteo, $B$ pasa de $-15$ a $0$. La diferencia que se ve es 3, el efecto.
:::
### 3. Doble resta
:::anota
$$\begin{aligned}&(\n{1}{\text{ATT}+B_{\text{desp}}})-\n{2}{B_{\text{antes}}}\\[4pt]&\quad=\text{ATT}+(\n{3}{B_{\text{desp}}-B_{\text{antes}}})\end{aligned}$$
1 arriba | lo que se ve después
2 arriba | lo que se ve antes: solo sesgo
3 abajo | cero, si las tendencias son paralelas
:::
:::cuenta Si el sesgo cambia
Con $-15$ antes y después, $3-15+15=3$. Si después es $-13$, sale $3-13+15=5$.
:::
:::nota Relación con las tendencias paralelas
$B_{\text{desp}}-B_{\text{antes}}$ es el cambio sin programa de un grupo menos el del otro.
:::
### 4. Efecto dentro de cada $x$
Aplica (a) solo a quienes comparten $x$. Lo que ves es:
:::anota
$$\n{1}{\text{ATT}(x)}+\n{2}{B(x)}$$
1 arriba | el efecto en ese grupo
2 abajo | cero: ahí ya no hay diferencias que importen
:::
Promedia $\text{ATT}(x)$ con la proporción de cada $x$ entre quienes recibieron. **Queda probado (c).**
:::usa promedio-grupo a
El promedio general es el promedio de los promedios.
:::
:::cuenta Dos zonas
Si el efecto es 2 en una zona y 4 en la otra, y el 80 % de los participantes es de la primera: $0.8\cdot2+0.2\cdot4=2.4$.
:::
### 5. Comparación cerca del corte
Aplica (a) a quienes tienen un puntaje entre $c-h$ y $c+h$. Si $E[Y(0)\mid R=r]$ no salta en $c$, los dos lados tienen casi el mismo $Y(0)$, y $B$ se achica con $h$. **Queda probado (b).**
:::cuenta Una nota y su corte
Si cada punto de la nota agrega 50 soles sin programa, con $h=2$ el sesgo es $50\cdot2=100$. Con $h=0.5$, $25$.
:::

## Un ejemplo resuelto
En La Ciudad se da un bono que sube el gasto en 3 soles. Se entrega a los 450 hogares más pobres.

- **Lo que ves:** quienes lo reciben gastan 12 soles **menos**.
- **El cálculo:** la diferencia negativa viene de que ya eran más pobres.

:::anota
$$\n{1}{-12}=\n{2}{3}+\n{3}{(-15)}$$
1 arriba | lo que ves
2 abajo | lo que hace el bono
3 arriba | la diferencia previa: esto es $B$
:::

**Método adecuado.** Los que entraron estaban debajo de un corte de ingreso. Es una discontinuidad: compara a quienes quedaron justo a cada lado.

**Con una medición previa.** Si hubiera gasto del año anterior, la doble resta también serviría, con una duda: los hogares que tuvieron un mal año suelen recuperarse solos.

## Problemas
### Valor del sesgo de selección
Quienes participaron ganan 1300 y quienes no, 1500. Otro estudio, con sorteo, dice que el programa sube el ingreso en 90. ¿Cuánto vale $B$?
:::respuesta -290
Correcto.
:::
:::si -200
Eso es la diferencia observada, que incluye el efecto.
:::
:::si -110
El efecto se resta: $-200-90$.
:::
:::pista
$-200=90+B$.
:::
:::solución
$B=-290$.
:::
### ATT con dos zonas
Entre quienes recibieron, el 70 % es rural. La diferencia entre recibir y no es 4 en lo rural y 1 en lo urbano. Si dentro de cada zona no hay sesgo, ¿cuánto vale el ATT?
:::respuesta 3.1
Correcto.
:::
:::si 2.5 sin-pesos
Ese es el promedio simple. Pesa más lo rural, porque recibió más.
:::
:::pista
Pesos 0.7 y 0.3.
:::
:::solución
:::anota
$$\n{1}{0.7}\cdot4+\n{2}{0.3}\cdot1=3.1$$
1 arriba | la parte rural de quienes recibieron
2 abajo | la parte urbana
:::
:::
### Método para un programa voluntario
Un programa voluntario ya terminó. Solo hay una encuesta posterior, con edad, estudios y distrito. ¿Qué queda?
:::opciones
- Emparejar o ponderar :: Correcto. Es el supuesto más fuerte de todos. Hay que decir qué no se midió y qué sesgo podría causar.
- Doble resta :: No hay antes.
- Discontinuidad :: Nadie entró por un puntaje.
:::
:::pista
Busca un sorteo, un corte, un antes y un instrumento.
:::
:::solución
La primera.
:::
### Alcance de una discontinuidad
Un estudio con discontinuidad halla un gran efecto de la pensión en hogares justo debajo del corte. ¿Se puede decir que servirá igual a los más pobres?
:::opciones
- No, habla de quienes están cerca del corte :: Correcto. Los más pobres están lejos del corte, y nadie los comparó.
- Sí, el corte decide para todos :: Decide para todos y compara solo a los cercanos.
- Sí, si la muestra es grande :: Más casos dan precisión en el mismo lugar.
:::
:::pista
¿A quién se comparó con quién?
:::
:::solución
La primera. El resultado de un sorteo vale para la población sorteada, y el de un instrumento, para los que participaron gracias a él.
:::
### Tres estudios sobre la multa por no votar
Tres equipos estudiaron la multa electoral peruana. Un experimento avisó a votantes de una rebaja y halló una elasticidad de 0.21. Una doble resta entre distritos halló 0.03. Una discontinuidad, cerca de 0.015. ¿Alguno está mal?
:::pista
¿Quién se enteró del cambio en cada caso?
:::
:::solución
No hace falta. En el experimento, a la gente se le dijo. En los otros dos, la ley cambió y muchos no se enteraron. Miden preguntas distintas: cuánto importa la multa a quien la conoce, y cuánto influye un cambio de ley. Los tres coinciden en el signo, y en que la multa influye poco.
:::

## Cuándo no vale
- **El método no corrige un mal dato.** Un sorteo mal cumplido puede ser peor que una buena doble resta.
- **No hay un orden fijo de calidad.** El sorteo necesita menos supuestos. Entre los demás, depende del caso.
- **Usar dos métodos con supuestos distintos** y llegar a lo mismo da más respaldo que uno solo muy elaborado.
- **La tabla supone que hay alguien con quién comparar.** Si el programa llegó a todos a la vez, ve [[series-interrumpidas|series de tiempo interrumpidas]]. Si hay un solo caso, ve [[contribucion|análisis de contribución]].

## En R
```r
# lo que ves = efecto + sesgo
g   <- 21.6 + (1:900 - 450.5) / 30           # 900 gastos inventados, con promedio 21.6
rec <- rank(g) <= 450                        # el programa va a la mitad que gasta menos
mean((g + 3 * rec)[rec]) - mean(g[!rec])     # -12.0
mean(g[rec]) - mean(g[!rec])                 # -15.0: el sesgo
```

## Para el informe
:::anota
"{1:No hubo asignación aleatoria}. El programa se entregó según un puntaje con corte en 14, lo que permite comparar a los postulantes cercanos al corte. {2:El resultado vale para ellos}."
1 arriba | se dice primero
2 abajo | y para quién vale, al final
:::

## Dónde leerlo
- Gertler y otros, <a href="https://publications.iadb.org/es/la-evaluacion-de-impacto-en-la-practica-segunda-edicion" target="_blank" rel="noreferrer">La evaluación de impacto en la práctica</a>, del Banco Mundial y el BID, gratis en español, tiene un capítulo por método.
- Cunningham, <a href="https://mixtape.scunning.com/" target="_blank" rel="noreferrer">Causal Inference: The Mixtape</a>, en inglés.

## Explícalo sin mirar
1. La identidad "la diferencia observada es efecto más sesgo".
1. Qué supone cada uno de los cinco métodos.
1. Para quién vale el resultado de cada uno.
1. Un programa que conozcas: por qué unos entraron y otros no.
