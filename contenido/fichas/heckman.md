---
en: Heckman sample selection model, inverse Mills ratio
simbolos: ["c", "\\lambda(c)", "\\varphi", "\\Phi", "\\rho", "\\sigma"]
alias: [Heckman, corrección de Heckman, Heckman correction, modelo de selección, sample selection model, razón inversa de Mills, inverse Mills ratio, Heckit, sueldo de los que trabajan]
preguntas: ["Solo veo el sueldo de quienes trabajan. ¿Cómo comparo?", "¿Qué hace la corrección de Heckman?"]
respuesta: "El resultado solo se ve en algunos, y esos no son cualquiera. Heckman estima cuánto cambia el promedio por esa selección y lo resta."
formula: |
  $$\n{1}{2399}-\n{2}{500}\cdot\n{3}{0.80}=2000$$
  1 arriba | sueldo promedio de las que trabajan
  2 abajo | cuánto pesa la selección
  3 arriba | cuán elegidas son, si trabaja la mitad
  lee | dos mil trescientos noventa y nueve menos quinientos por cero punto ocho, dos mil.
figura: heckman
calculadora: heckman
apuesta:
  p: "Entre mujeres con hijos trabaja la mitad. Entre mujeres sin hijos, el 84 %. Las primeras ganan más en promedio. ¿Tener hijos sube el sueldo?"
  o: ["Quizá no: entre ellas trabajan sobre todo las de mejor oferta", "Sí, los datos son claros", "No se puede calcular ningún promedio"]
  x: "Cuanto menos gente trabaja, más elegidas son las que se ven."
confunde:
  - [no-responde, "Ahí se corrige con pesos por lo que se sabe de quienes no respondieron. Aquí la causa es algo que no se ve."]
  - [cotas-lee, "**\"Siempre hay que modelar la selección.\"** También se puede dar un rango sin modelo, con el mejor y el peor caso."]
---
## Notación
Se quiere comparar la oferta de sueldo de mujeres con y sin hijos pequeños. La oferta solo se conoce si la aceptaron. Son datos inventados.

- $c$ | **La facilidad para entrar en la muestra,** en desviaciones estándar. | $0$ con hijos, $1$ sin hijos
- $\Phi(c)$ | **La parte que trabaja:** el área de la campana hasta $c$. | $50\,\%$ y $84\,\%$
- $\varphi(c)$ | **La altura de la campana en $c$.** | $0.399$ y $0.242$
- $\lambda(c)=\varphi(c)/\Phi(c)$ | **Cuán elegidas son las que se ven.** Es la razón de Mills. | $0.80$ y $0.29$
- $\mu$ | **El promedio de todas las ofertas del grupo,** aceptadas o no. | $2000$
- $v$ | **Lo propio de cada una** que la empuja a trabajar. |
- $e$ | **Lo propio de cada una** en el sueldo. |
- $\rho$ | **La correlación** entre lo que empuja a trabajar y lo que sube el sueldo. |
- $\sigma$ | **La desviación del sueldo** que no se explica. |
- $\rho\sigma$ | **Cuánto pesa la selección,** en soles. | $500$

### Símbolos de fichas anteriores
- $E(\,)$ | **El promedio.** |

## Definición y supuestos
Hay dos cuentas a la vez:
:::anota
$$\text{sueldo}=\n{1}{\mu+e}\qquad\text{trabaja si }\n{2}{c+v}>0$$
1 arriba | promedio del grupo más lo propio de cada una
2 abajo | facilidad del grupo más lo propio de cada una
:::
Se supone que:
1. $v$ sigue una campana con promedio 0 y desviación 1.
1. Lo propio de cada una en el sueldo tiene una parte ligada a $v$: $e=\rho\sigma v+\text{resto}$, y el resto es independiente de $v$.
1. Se conoce si cada persona trabaja, también de las que no trabajan.

## Teorema
### a. El promedio que se ve
:::anota
$$E(\text{sueldo}\mid\text{trabaja})=\mu+\n{1}{\rho\sigma\,\lambda(c)}$$
1 arriba | lo que agrega la selección
:::
### b. Cuándo no hace falta corregir
Si $\rho=0$, el promedio de las que trabajan es el de todas.

## Demostración
**El plan.** Se calcula cuánto vale $v$, en promedio, entre las que trabajan. Después se pasa al sueldo.

### 1. Promedio de $v$ entre las que trabajan
Trabajan las que tienen $v>-c$. El promedio en ese tramo es
$$\frac{1}{\Phi(c)}\int_{-c}^{\infty}v\,\varphi(v)\,dv=\frac{\varphi(-c)}{\Phi(c)}=\lambda(c)$$
La derivada de $-\varphi(v)$ es $v\varphi(v)$, y por eso la integral es $\varphi(-c)$. La campana es simétrica: $\varphi(-c)=\varphi(c)$, y el área a la derecha de $-c$ es $\Phi(c)$.
:::usa pedacitos
La integral se resuelve buscando una función cuya derivada sea la que está adentro.
:::
:::cuenta Los dos grupos
Con hijos: $0.399/0.5=0.80$. Sin hijos: $0.242/0.841=0.29$.
:::
### 2. Pasar al sueldo
$E(e\mid\text{trabaja})=\rho\sigma\,E(v\mid\text{trabaja})+0=\rho\sigma\lambda(c)$. Se suma $\mu$. **Queda probado (a).** Con $\rho=0$ el agregado desaparece. **Queda probado (b).**
:::cuenta Los dos promedios
Con el mismo $\mu=2000$: $2000+500\cdot0.80=2399$ y $2000+500\cdot0.29=2144$.
:::

## Un ejemplo resuelto
Las que tienen hijos ganan 2399 soles en promedio y las demás 2144. **Parece que tener hijos agrega 255 soles.**

:::anota
$$\n{1}{2399-500\cdot0.798}=2000\qquad\n{2}{2144-500\cdot0.288}=2000$$
1 arriba | con hijos
2 abajo | sin hijos
:::

**La diferencia era pura selección.** Con hijos pequeños, trabajar cuesta más, y lo aceptan sobre todo las que reciben una buena oferta.

**En la práctica son dos pasos:**
1. Una regresión para predecir quién trabaja, con todas. De ahí sale $\lambda$ para cada una.
1. La regresión del sueldo, solo con las que trabajan y con $\lambda$ como una variable más. Su coeficiente es $\rho\sigma$.

**La pieza que lo sostiene** es una variable que cambie la decisión de trabajar y no el sueldo, por ejemplo una guardería cerca. Sin ella, $\lambda$ es casi una recta de las mismas variables, y la cuenta no puede separar una cosa de la otra.

## Problemas
### Razón de Mills
En un grupo se ve el resultado de la mitad de las personas. La altura de la campana en el centro es 0.399. ¿Cuánto vale $\lambda$?
:::respuesta 0.798 0.005
Correcto.
:::
:::si 0.399
Falta dividir entre la parte que se ve.
:::
:::si 0.2
Se divide entre 0.5, no se multiplica.
:::
:::pista
$0.399/0.5$.
:::
:::solución
$0.798$. Las que se ven están, en promedio, 0.8 desviaciones por encima de todas en lo que empuja a participar.
:::
### Quitar la selección
El sueldo promedio de los que trabajan es 2300 soles. El coeficiente de $\lambda$ es 400, y $\lambda$ vale 0.5 en este grupo. ¿Cuál sería el promedio si se viera a todos?
:::respuesta 2100 1 soles
Correcto.
:::
:::si 2500
Sumaste. La selección ya está dentro de los 2300 y hay que quitarla.
:::
:::si 1900
Falta multiplicar por 0.5.
:::
:::pista
$2300-400\cdot0.5$.
:::
:::solución
$2300-200=2100$ soles.
:::
### Qué variable sirve
Se modela el sueldo de quienes trabajan. ¿Cuál es la mejor variable para incluir solo en la primera regresión?
:::opciones
- Distancia a la guardería más cercana :: Correcto. Cambia el costo de trabajar y es difícil que cambie el sueldo ofrecido.
- Años de estudio :: Cambian la decisión y también el sueldo. Van en las dos.
- Ninguna, la campana alcanza :: Sin una variable así, el resultado depende casi solo del supuesto de la campana.
:::
:::pista
Tiene que mover quién se ve, y no lo que se ve.
:::
:::solución
Se piensa igual que en una variable instrumental: [[iv]]. Y como ahí, que no afecte al resultado no se puede comprobar con los datos.
:::
### Cuanto menos se ve
Se sabe que $\lambda(c)>-c$ para todo $c$, y que su derivada es $-\lambda(c)\,(c+\lambda(c))$. Demuestra que $\lambda$ baja cuando se ve a más gente.
:::pista
¿Qué signo tiene cada factor?
:::
:::solución
$\lambda(c)$ es positiva, porque es una altura entre un área. $c+\lambda(c)$ también, porque $\lambda(c)>-c$. Con el signo menos, la derivada es negativa. A mayor $c$, más gente se ve y menos elegida es. Si se viera a todos, $\lambda$ sería cero.
:::

## Cuándo no vale
- **Sin una variable que mueva solo la selección** el resultado es inestable. Se informa también la regresión sin corregir.
- **Si no hay campana,** la corrección puede alejar más que acercar.
- **Con pocos casos** suele aumentar tanto el margen que no compensa.
- **Si el resultado no existe para los demás,** como la nota de quien nunca estudió, la pregunta misma no tiene sentido.
- **Es una entre varias salidas.** Conviene acompañarla con cotas: [[cotas-lee]].

## En R
```r
mills <- function(c) dnorm(c) / pnorm(c)
round(mills(c(0, 1)), 3)                              # 0.798 0.288
round(2000 + 500 * mills(c(0, 1)))                    # 2399 2144
set.seed(5); n <- 1e5; hijos <- rbinom(n, 1, .5); guarderia <- rbinom(n, 1, .5)
v <- rnorm(n); sueldo <- 2000 + 500 * v + rnorm(n, sd = 300)
trabaja <- 0.5 - 1 * hijos + 1 * guarderia + v > 0
paso1 <- glm(trabaja ~ hijos + guarderia, family = binomial("probit"))
lambda <- mills(predict(paso1))
round(coef(lm(sueldo ~ hijos, subset = trabaja))[2])            # 203, sin corregir
round(coef(lm(sueldo ~ hijos + lambda, subset = trabaja))[2:3]) # -2 y 508, cerca de 0 y de 500
# sampleSelection::selection() da también los errores estándar correctos
```

## Para el informe
"El sueldo se observa solo en quienes trabajan. Se corrigió con un modelo de selección que usa la distancia a la guardería. Sin corregir, la diferencia es de 255 soles. Corregida, cercana a cero."

## Dónde leerlo
<a href="https://www.stat.berkeley.edu/~census/freesel.pdf" target="_blank" rel="noreferrer">Dunning y Freedman</a> explican el modelo y por qué piden cautela: todo depende de que el modelo de selección sea correcto. En inglés.

## Explícalo sin mirar
1. Por qué el grupo donde menos trabajan puede mostrar sueldos más altos.
1. Qué mide $\lambda$.
1. Para qué sirve la variable de la guardería.
:::modelo Por qué el grupo donde menos trabajan puede mostrar sueldos más altos.
Trabajar tiene un costo distinto en cada grupo. Donde el costo es alto, solo aceptan las que reciben ofertas buenas, y las demás se quedan fuera de la base. El promedio que se ve es el de las mejores ofertas. Donde casi todas trabajan, el promedio incluye ofertas de todo tipo.
- La oferta baja no se acepta y no se ve.
- Con menos participación, la selección es más fuerte.
- La diferencia puede salir sin que las ofertas sean distintas.
falta | Concluir que tener hijos sube la oferta de sueldo.
:::
