---
en: selection bias
simbolos: []
alias: [sesgo de selección, autoselección, selección, confusión, grupos no comparables, self-selection]
preguntas: ["¿El programa funcionó o ya eran mejores alumnos?", "Los que participaron están peor, ¿entonces no sirve?"]
respuesta: "Es la distancia que ya había entre quienes entraron al programa y quienes no, y que se confunde con el efecto."
formula: |
  $$\n{1}{\text{lo que ves}}=\n{2}{\tau_T}+\n{3}{\text{sesgo}}$$
  1 arriba | la diferencia entre los dos grupos
  2 abajo | lo que hizo el programa
  3 arriba | la distancia que ya tenían
  lee | la diferencia que ves es el efecto en quienes participaron más la que ya había.
figura: sesgo
ejercicios: [c04-sesgo-14]
apuesta:
  p: "Un programa suma 3 soles a cada hogar y se entrega a los 450 más pobres de La Ciudad. ¿Qué ves si los comparas con los otros 450?"
  o: [Que gastan mucho menos, Que gastan 3 soles más, Que gastan un poco más]
  x: "Ves unos 12 soles menos. El programa sumó 3, pero ya los separaban 15."
confunde:
  - [contrafactual, "**\"Si los participantes terminan peor que los demás, el programa les hizo daño.\"** Es falso si ya partían peor. La diferencia que se ve junta el efecto con la distancia que ya había. El contrafactual es el dato que falta para separarlos."]
  - [no-responde, "En una encuesta también hay selección: quién contesta. La cuenta se parece y el problema es otro."]
---
## Notación
Todos los símbolos de esta ficha se leen por partes, de izquierda a derecha:
:::anota
$$\n{1}{E}[\n{2}{Y(0)}\mid\n{3}{T=1}]$$
1 arriba | el promedio
2 abajo | de lo que tendrían sin el programa
3 arriba | entre quienes sí lo recibieron
lee | cuánto tendrían, en promedio, los que recibieron el programa si no lo hubieran recibido.
:::

- $E[Y\mid T=1]$ | **Lo que se ve en quienes recibieron.** | A y B: $5.5$
- $E[Y\mid T=0]$ | **Lo que se ve en los demás.** | C y D: $7$
- $E[Y(0)\mid T=1]$ | **Lo que habrían tenido los que recibieron, sin el programa.** No se ve. | $3$
- $\tau_T$ | **El efecto en quienes recibieron.** | $2.5$
- $\tau_C$ | **El efecto que habría tenido en los demás.** Tampoco se ve. | $0.5$
- $p$ | **La parte que recibió.** | $\tfrac12$
- $\tau$ | **El efecto promedio en todos.** Junta $\tau_T$ y $\tau_C$ según cuántos hay de cada uno. | $1.5$

### Símbolos de fichas anteriores
- $Y(1),\;Y(0)$ | **Los dos resultados posibles** de cada persona, con programa y sin él. |

## Definición y supuestos
El **sesgo de selección** es la diferencia entre los dos grupos en un mundo donde nadie recibió el programa:
:::anota
$$\n{1}{E[Y(0)\mid T=1]}-\n{2}{E[Y(0)\mid T=0]}$$
1 arriba | los que entraron, si no hubieran entrado
2 abajo | los que no entraron, tal como están
:::
En muestreo, "sesgo de selección" nombra otro problema: que parte de la población no pudiera salir en la muestra. Aquí aparece porque alguien decidió quién entraba al programa: la persona, un funcionario o una regla. Si esa decisión tiene que ver con el resultado, los grupos ya eran distintos.

Lo que sigue no supone nada sobre cómo se eligió. Vale siempre, y por eso sirve para ver qué falta.
:::cuenta En las cuatro casas
Si reciben A y B, sin programa ellas gastarían 3 y las otras 7. El sesgo es $-4$.
:::

## Teorema
### a. Diferencia observada y efecto en quienes recibieron
:::anota
$$\begin{aligned}&\n{1}{E[Y\mid T=1]-E[Y\mid T=0]}\\&\quad=\tau_T+\n{2}{\text{sesgo}}\end{aligned}$$
1 arriba | lo que ves: un grupo menos el otro
2 abajo | lo que ya los separaba
:::
### b. Diferencia observada y efecto en todos
:::anota
$$\begin{aligned}&\text{lo que ves}=\tau+\n{1}{\text{sesgo}}\\[4pt]&\quad+\n{2}{(1-p)(\tau_T-\tau_C)}\end{aligned}$$
1 arriba | ya eran distintos
2 abajo | les sirve más a los que entraron
:::
### c. Condición para que no haya sesgo
Si $T$ es independiente de $Y(0)$ y de $Y(1)$, lo que ves es $\tau$.

## Demostración
**El plan.** La diferencia que se ve mezcla dos cosas, y falta un dato para separarlas: cómo les habría ido a los participantes sin el programa. Se suma y se resta ese dato, y la diferencia queda partida en efecto y sesgo. (b) pasa al efecto en todos, y (c) muestra qué términos desaparecen con un sorteo.

### 1. Suma y resta del contrafactual
En quienes recibieron, $Y=Y(1)$. En los demás, $Y=Y(0)$. Suma y resta $E[Y(0)\mid T=1]$:
:::anota
$$\begin{aligned}&E[Y(1)\mid T=1]-E[Y(0)\mid T=0]\\[4pt]&\quad=E[Y(1)\mid T=1]\n{1}{-E[Y(0)\mid T=1]}\\[16pt]&\quad\n{2}{+E[Y(0)\mid T=1]}-E[Y(0)\mid T=0]\end{aligned}$$
1 derecha | se resta aquí
2 derecha | y se vuelve a sumar aquí: no cambia nada
:::
La primera línea del resultado es $\tau_T$ y la segunda, el sesgo. **Queda probado (a).** El número que se sumó y se restó es justo el contrafactual.
:::usa contrafactual a
Qué se observa en cada grupo.
:::
:::cuenta En las cuatro casas
$$5.5-7=2.5+(-4)=-1.5$$
:::
### 2. Paso al efecto en todos
Como $\tau=p\,\tau_T+(1-p)\,\tau_C$, el efecto en quienes recibieron se puede escribir así:
:::anota
$$\tau_T=\n{1}{\tau}+(1-p)(\n{2}{\tau_T-\tau_C})$$
1 arriba | el efecto en todos
2 abajo | cuánto más les sirve a los que entraron
:::
Se pone en (a). **Queda probado (b).** Hay dos maneras de equivocarse sobre el efecto en todos: que los grupos fueran distintos desde antes, o que el programa le sirva más a quienes entraron.
:::usa promedio-grupo a
Un promedio partido en dos grupos.
:::
:::cuenta En las cuatro casas
$$1.5-4+\tfrac12(2.5-0.5)=-1.5$$
:::
### 3. Selección independiente del resultado
Si $T$ es independiente de $Y(0)$, su promedio es el mismo en los dos grupos y el sesgo vale cero. Si además lo es de $Y(1)$, el efecto promedio también es el mismo: $\tau_T=\tau_C$. Los dos términos que sobran en (b) desaparecen. **Queda probado (c).** Un sorteo es la manera de garantizar esa independencia.
:::usa independencia
Si son independientes, condicionar no cambia el promedio.
:::
:::cuenta En las cuatro casas
Con A y D, el sesgo es $5-5=0$ y ves $6.5-5=1.5$. Fue casualidad: un sorteo garantiza cero en promedio, y no en cada caso.
:::

## Comprobarlo a mano
Hay seis maneras de entregar el programa a dos casas. Tapa las dos últimas columnas y calcúlalas.

| Reciben | Lo que ves | Efecto en ellas | Sesgo |
|:--|--:|--:|--:|
| A y B | −1.5 | 2.5 | −4 |
| A y C | 0 | 2 | −2 |
| A y D | 1.5 | 1.5 | 0 |
| B y C | 1.5 | 1.5 | 0 |
| B y D | 3 | 1 | 2 |
| C y D | 4.5 | 0.5 | 4 |

En la primera fila el programa ayudó a las dos y parece que las perjudicó. En la última casi no hizo nada y parece que funcionó muy bien. La columna de lo que ves promedia 1.5, el efecto real. De ahí sale la [[sorteo|asignación por sorteo]].

## Un ejemplo resuelto
Una capacitación laboral atrae a gente con más ganas de trabajar. Sin ella, el 50 % de los inscritos tendría empleo, contra el 40 % de los no inscritos. Un año después trabaja el 58 % de los inscritos y el 40 % de los demás.

:::anota
$$\n{1}{58-40}=\n{2}{(58-50)}+\n{3}{(50-40)}$$
1 arriba | lo que ves: 18 puntos
2 abajo | el efecto en los inscritos: 8
3 arriba | el sesgo: 10
:::
Más de la mitad de la diferencia ya estaba ahí.

:::nota Dato que no se observa
En un estudio real no tienes el 50 %. Una evaluación busca una forma creíble de reemplazarlo.
:::

## Problemas
### Sesgo de una beca por mérito
Una beca se da a los mejores alumnos. Los becados promedian 16 y los demás, 12. Un registro permite calcular que, sin la beca, los becados habrían sacado 15.5. ¿Cuánto vale el sesgo?
:::respuesta 3.5
Correcto. De los 4 puntos, solo 0.5 son de la beca.
:::
:::si 0.5
Ese es el efecto en los becados.
:::
:::si 4
Esa es la diferencia completa.
:::
:::pista
Compara a los dos grupos en un mundo sin beca.
:::
:::solución
:::anota
$$\n{1}{15.5}-\n{2}{12}=3.5$$
1 arriba | los becados, sin beca
2 abajo | los demás, que tampoco la tuvieron
:::
:::
### Dirección del sesgo
Un comedor popular se instala en las zonas con más hambre. Comparas la desnutrición de esas zonas con la de las demás. ¿En qué dirección va el sesgo?
:::opciones
- El comedor parece peor de lo que es :: Correcto. Esas zonas ya tenían más desnutrición, y eso se le carga al comedor.
- El comedor parece mejor de lo que es :: Eso pasaría si lo hubieran puesto donde había menos hambre.
- No hay error si las zonas son muchas :: Con más zonas el error se mide con más precisión, pero sigue ahí.
:::
:::pista
¿Cómo estaban esas zonas antes del comedor?
:::
:::solución
El sesgo es positivo en desnutrición, así que el comedor puede ayudar mucho y parecer dañino. Es lo habitual en los programas sociales bien enfocados.
:::
### Comparación dentro de cada nivel de ingreso
Dentro de cada nivel de ingreso, entrar al programa no depende de $Y(0)$ ni de $Y(1)$. Demuestra que comparar dentro de cada nivel y promediar las diferencias con el peso de cada nivel en la población da $\tau$.
:::pista
Aplica (c) dentro de cada nivel y después la esperanza total.
:::
:::solución
Sea $X$ el nivel. Por (c), dentro de $X=x$ la diferencia que ves es $\tau(x)=E[Y(1)-Y(0)\mid X=x]$. Entonces
:::anota
$$\sum_x\n{1}{P(X=x)}\,\n{2}{\tau(x)}=E\bigl[E(Y(1)-Y(0)\mid X)\bigr]=\tau$$
1 arriba | qué parte de la gente tiene ese ingreso
2 abajo | la diferencia entre gente de igual ingreso
:::
Hace falta que en cada nivel haya gente con programa y gente sin él. Y todo depende de la primera frase del enunciado, que los datos no pueden confirmar: siempre puede faltar una variable.
:::
### Diferencia con efecto constante
Todas las casas ganan 2 soles con el programa y lo reciben A y B. ¿Qué diferencia ves?
:::respuesta -2 soles
Correcto. El sesgo sigue siendo −4: depende de quién entra, no de cuánto ayuda.
:::
:::si 2
Ese es el efecto. Falta el sesgo.
:::
:::si -4
Ese es solo el sesgo.
:::
:::pista
Sin programa gastan 2, 4, 6 y 8.
:::
:::solución
:::anota
$$\n{1}{5}-\n{2}{7}=-2$$
1 arriba | A y B pasan a 4 y 6
2 abajo | C y D siguen en 6 y 8
:::
Ese $-2$ es el efecto, 2, menos los 4 que ya los separaban.
:::

## Cuándo no vale
- **La descomposición vale siempre, pero no se puede calcular.** Uno de sus números no se observa nunca.
- **Que los grupos se parezcan en edad e ingreso no prueba que se parezcan en todo.** Las ganas o el apoyo de la familia casi nunca se miden.
- **Quitar gente también selecciona.** Analizar solo a quienes terminaron el programa crea un sesgo nuevo.
- **¿Hay sesgo o no?** Una manera de descubrirlo es mirar un resultado que el programa no podía cambiar: ve [[control-negativo|control negativo]].

## En R
```r
y0 <- c(2, 4, 6, 8); y1 <- c(5, 6, 7, 8)
t  <- c(1, 1, 0, 0)
y  <- ifelse(t == 1, y1, y0)
mean(y[t == 1]) - mean(y[t == 0])     # -1.5, lo que ves
mean((y1 - y0)[t == 1])               #  2.5, el efecto en ellas
mean(y0[t == 1]) - mean(y0[t == 0])   # -4, el sesgo
```

## Para el informe
:::anota
"{1:Los participantes eran más pobres} que los no participantes antes del programa. La diferencia simple entre ambos no se interpreta como su efecto."
1 arriba | la distancia que ya había, dicha primero
:::

## Dónde leerlo
- La evaluación de impacto en la práctica, capítulo 3, sobre las comparaciones que engañan.
- Angrist y Pischke, <i lang="en">Mastering 'Metrics</i>, capítulo 1.

## Explícalo sin mirar
1. Qué número se suma y se resta en la demostración, y por qué.
1. Un programa que funciona y parece dañino.
1. Por qué una muestra enorme no reduce este sesgo.
1. Qué tendría que ser cierto para que controlar por ingreso lo corrija.
