---
en: back-door criterion, standardization
simbolos: []
alias: [criterio de la puerta trasera, backdoor criterion, back-door, ajuste por confusores, fórmula de ajuste, estandarización causal, g-formula, qué controlar]
preguntas: ["¿Qué variables tengo que controlar para medir un efecto?", "¿Puede un programa que sirve parecer dañino?"]
respuesta: "Hay que cerrar todos los caminos que llegan a la causa por atrás, sin fijar nada que ella produzca. Después se compara dentro de cada grupo y se promedia."
formula: |
  $$\text{efecto}=\sum_x\n{1}{P(x)}\left(\n{2}{\bar Y_{1x}}-\n{3}{\bar Y_{0x}}\right)$$
  1 abajo | cuánta gente hay en cada grupo
  2 arriba | con el programa, en ese grupo
  3 abajo | sin el programa, en ese grupo
  lee | se compara dentro de cada grupo y se promedia según el tamaño de los grupos en toda la población.
figura: puerta-trasera
apuesta:
  p: "Quienes se capacitaron tienen empleo en 39 %. Quienes no, en 44 %. ¿La capacitación daña?"
  o: ["No se sabe, depende de quiénes se capacitaron", "Sí, 5 puntos", "No tiene efecto"]
  x: "Si se capacitó sobre todo gente de zonas con poco empleo, el programa puede servir y aun así perder en esa comparación."
confunde:
  - [emparejar, "Allí está la cuenta con puntajes y pesos. Aquí, cómo decidir qué variables entran en ella."]
  - [omitida, "La variable omitida mide el daño de no controlar una causa común. Aquí se busca la lista completa que evita ese daño."]
---
## Notación
Un programa inventado de capacitación. $Y$ vale 1 si la persona consigue empleo. $X$ dice si vive en zona rural.

| Zona | Gente | Se capacita | Empleo sin | Empleo con |
|:--|--:|--:|--:|--:|
| Urbana | 60 % | 20 % | 50 % | 60 % |
| Rural | 40 % | 70 % | 20 % | 30 % |

- $T$ | **La causa:** 1 si recibió el programa. |
- $X$ | **Lo que se controla.** Puede ser una variable o varias juntas. | zona
- $P(x)$ | **Parte de la población en ese grupo.** | $0.6$ y $0.4$
- $\bar Y_{1x},\;\bar Y_{0x}$ | **Promedio de $Y$ en el grupo $x$,** con el programa y sin él. Es $E(Y\mid T{=}1,x)$ y $E(Y\mid T{=}0,x)$. |
- $P(x\mid T{=}1)$ | **Parte de ese grupo entre quienes recibieron.** | $0.3$ y $0.7$

### Símbolos de fichas anteriores
- $Y(1),\;Y(0)$ | **El resultado de una persona con el programa y sin él.** |
- $E(Y\mid T,x)$ | **Promedio de $Y$** entre quienes tienen ese $T$ y ese $x$. |

## Definición y supuestos
Un **camino por la puerta trasera** empieza con una flecha que llega a $T$:
:::anota
$$\n{1}{T\leftarrow}\;\text{zona}\;\n{2}{\to Y}$$
1 abajo | entra por atrás
2 abajo | y llega al resultado
:::

El conjunto $X$ **cumple el criterio** si cierra todos esos caminos y no contiene nada que $T$ produzca.

1. Con $X$ fija, recibir el programa no depende de lo que le pasaría a la persona. Es lo que garantiza el criterio si el diagrama es correcto.
1. En cada grupo hay gente con programa y sin él.
1. El resultado de una persona no depende de si otra recibió el programa.

## Teorema
### a. El efecto se puede calcular
Si $X$ cumple el criterio, $E[Y(1)]=\sum_xP(x)\,E(Y\mid T{=}1,x)$, y lo mismo con 0.
### b. De dónde sale el error de la comparación simple
La comparación simple usa otros pesos para cada lado:
:::anota
$$E(Y\mid T{=}1)=\sum_x\n{1}{P(x\mid T{=}1)}\,E(Y\mid T{=}1,x)$$
1 abajo | la mezcla de quienes recibieron
:::

## Demostración
**El plan.** Se parte del promedio que se quiere, con todos en el programa. Se separa por grupos y se usa que dentro de un grupo quienes recibieron representan a los demás.

### 1. Separar y reemplazar
El promedio de $Y(1)$ en toda la población es el promedio de sus promedios por grupo:
:::anota
$$E[Y(1)]=\sum_xP(x)\,\n{1}{E[Y(1)\mid x]}=\sum_xP(x)\,\n{2}{E[Y(1)\mid T{=}1,x]}$$
1 abajo | todos los del grupo
2 abajo | solo los que recibieron
:::
El segundo paso usa el primer supuesto: dentro de $x$, quienes recibieron se parecen a todos. Y en ellos $Y(1)$ es lo que se observa. **Queda probado (a).**
:::usa promedio-grupo
El promedio total es el promedio de los promedios de cada grupo, pesados por su tamaño.
:::
:::cuenta Con todos y sin nadie
Con todos capacitados: $0.6\cdot0.60+0.4\cdot0.30=0.48$. Sin nadie: $0.6\cdot0.50+0.4\cdot0.20=0.38$. El efecto es de 10 puntos.
:::
### 2. La comparación simple
Entre quienes recibieron, el promedio también se separa por grupos, pero con la mezcla de ellos, no la de todos. **Queda probado (b).** Si la mezcla es distinta en los dos lados, parte de la diferencia es la mezcla.
:::cuenta Por qué sale al revés
De los capacitados, 70 % es rural: $0.3\cdot0.60+0.7\cdot0.30=0.39$. De los no capacitados, 20 %: $0.8\cdot0.50+0.2\cdot0.20=0.44$.
:::

## Un ejemplo resuelto
| Comparación | Con | Sin | Diferencia |
|:--|--:|--:|--:|
| Simple | 39 % | 44 % | $-5$ puntos |
| Zona urbana | 60 % | 50 % | 10 |
| Zona rural | 30 % | 20 % | 10 |
| **Ajustada** | **48 %** | **38 %** | **10** |

El programa sirve lo mismo en las dos zonas. La comparación simple sale negativa porque se capacitó más gente donde hay menos empleo.

**La cuenta es sencilla. Lo difícil es la lista.** Si además hubiera ido la gente con más ganas, y nadie midió las ganas, el resultado ajustado seguiría torcido.

## Problemas
### Efecto promedio de dos grupos
En jóvenes el efecto es de 20 puntos y son 30 % de la población. En adultos es de 10. ¿Cuál es el efecto promedio?
:::respuesta 13 0.001 puntos
Correcto.
:::
:::si 15
Es el promedio simple. Cada grupo pesa según su tamaño.
:::
:::pista
$0.3\cdot20+0.7\cdot10$.
:::
:::solución
$6+7=13$.
:::
### Tasa si todos recibieran
Con el programa, la tasa es 90 % en la ciudad y 50 % en el campo. Vive en la ciudad 25 % de la población. ¿Qué tasa habría si todos lo recibieran?
:::respuesta 60 0.001 %
Correcto.
:::
:::si 70
Falta pesar por el tamaño de cada zona.
:::
:::pista
$0.25\cdot90+0.75\cdot50$.
:::
:::solución
$22.5+37.5=60$.
:::
### Grupo sin comparación
En las comunidades más alejadas nadie recibió el programa. ¿Qué se puede decir del efecto ahí?
:::opciones
- Nada con estos datos: no hay con quién comparar :: Correcto. Se informa el efecto solo para el resto, y se dice.
- Es el mismo que en las demás :: Sería una suposición, no un resultado.
- Es cero :: No haberlo recibido no dice qué habría pasado.
:::
:::pista
¿Qué promedio falta en la fórmula?
:::
:::solución
Falta el promedio con el programa en ese grupo. Un modelo lo inventa extendiendo una recta.
:::
### Lista de controles
Se estudia el efecto de una beca en terminar los estudios. ¿Qué conviene controlar?
:::opciones
- El ingreso del hogar antes de la beca :: Correcto. Influye en recibirla y en terminar.
- Las horas de trabajo durante la beca :: La beca puede bajarlas. Es parte de cómo actúa.
- Las dos :: La segunda es una consecuencia de la beca.
:::
:::pista
¿Cuál ocurrió antes?
:::
:::solución
Lo que se mide antes de la causa puede entrar. Lo que ella produce, no.
:::
### Mezcla igual en los dos lados
Demuestra que si los grupos se reparten igual entre quienes recibieron y quienes no, la comparación simple ya da el efecto.
:::pista
Si la mezcla es la misma en los dos lados, también es la de toda la población.
:::
:::solución
Si $P(x\mid T{=}1)=P(x\mid T{=}0)$, las dos son iguales a $P(x)$. Al reemplazar en (b), los pesos de la comparación simple son los de (a), y las dos cuentas coinciden. Es lo que logra un sorteo, sin tener que saber qué es $X$.
:::

## Cuándo no vale
- **Falta una causa común sin medir.** Ninguna cuenta lo arregla. Se calcula cuánto tendría que pesar para cambiar la conclusión: [[no-medido]].
- **La variable está mal medida.** El camino queda abierto en parte: [[control-mal-medido]].
- **Muchas variables y pocos casos.** Habrá grupos vacíos. Se usan [[emparejar|puntajes y pesos]] o una regresión.

## En R
```r
gente <- c(urbana = 0.6, rural = 0.4); recibe <- c(0.2, 0.7)
con <- c(0.60, 0.30); sin <- c(0.50, 0.20)
c(sum(gente * con), sum(gente * sin))                                # 0.48 y 0.38
round(c(sum(gente * recibe * con) / sum(gente * recibe),
  sum(gente * (1 - recibe) * sin) / sum(gente * (1 - recibe))), 2)   # 0.39 y 0.44
```

## Para el informe
"Sin ajustar, quienes se capacitaron tienen 5 puntos menos de empleo. Al comparar dentro de cada zona, tienen 10 puntos más. Suponemos que la zona es la única causa común."

## Dónde leerlo
El libro gratuito <a href="https://miguelhernan.org/whatifbook" target="_blank" rel="noreferrer">Causal Inference: What If, de Hernán y Robins</a>, dedica su primera parte a este ajuste. En inglés.

## Explícalo sin mirar
1. Qué es un camino por la puerta trasera.
1. Por qué la comparación simple salió al revés.
1. Qué no se debe poner en la lista.
:::modelo Por qué la comparación simple salió al revés.
En la zona rural hay menos empleo, y ahí se capacitó mucha más gente. El grupo de capacitados quedó lleno de personas que tenían menos posibilidades desde antes. Al comparar los dos grupos enteros se compara también campo con ciudad. Dentro de cada zona, los capacitados están mejor.
- La zona influye en capacitarse y en tener empleo.
- La mezcla de zonas es distinta en los dos grupos.
- Dentro de cada zona el signo cambia.
falta | Que después se promedia con el tamaño de cada zona en la población.
:::
