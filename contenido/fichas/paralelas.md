---
en: parallel trends assumption
simbolos: ["Δ⁰"]
alias: [tendencias paralelas, supuesto de tendencias paralelas, parallel trends, tendencias previas, pre-trends, tendencias comunes, placebo, supuesto de diferencias en diferencias]
preguntas: ["¿Cómo sé si las tendencias eran paralelas?", "¿El supuesto de tendencias paralelas se puede probar?"]
respuesta: "Es un supuesto sobre un camino que nadie vio: cómo habría seguido el grupo con programa si no lo hubiera recibido."
formula: 'E(\text{DD})-\text{ATT}=\Delta^0_1-\Delta^0_0'
figura: paralelas
apuesta:
  p: "Cinco años antes del programa, los dos grupos subían igual. ¿Queda probado que habrían seguido igual después?"
  o: ["No, da confianza y no lo prueba", "Sí", "Sí, si la prueba no sale significativa"]
  x: "El supuesto habla de después. Y una prueba no significativa puede ser falta de muestra."
confunde:
  - [did, "La resta se puede hacer siempre. Que sea un efecto depende de este supuesto."]
  - [no-es-no, "No rechazar que las tendencias previas sean iguales no prueba que lo sean."]
---
## Notación
- $\Delta^0_1$ | **Cuánto habría cambiado el grupo 1 sin programa.** No se ve. |
- $\Delta^0_0$ | **Cuánto cambió el grupo 0.** Se ve. | $2$
- $a,\;c$ | **Los niveles de partida** de los grupos 1 y 0, sin programa. | $10$ y $12$
- $d$ | **La diferencia de tendencias por período,** si es constante. |
- $\text{DD}_{-1}$ | **La doble resta con dos momentos previos.** También se le dice **placebo**. | debería ser $0$

## Definición y supuestos
**Tendencias paralelas** quiere decir $\Delta^0_1=\Delta^0_0$. Se suponen, además, que nadie se anticipa y que no hay derrames.

No es un hecho de los datos. Es una afirmación sobre un mundo que no ocurrió, y hay que defenderla con lo que se sabe del lugar y del programa.

## Teorema
### a. El sesgo
$$E(\text{DD})=\text{ATT}+(\Delta^0_1-\Delta^0_0)$$
### b. Depende de la escala
Si las tendencias son paralelas en soles y también en porcentaje, entonces los dos grupos partían del mismo nivel, o no cambió nada.
### c. Lo que dice el pasado
Si la diferencia de tendencias es $d$ en cada período, antes y después, el placebo tiene promedio $d$, igual al sesgo. Y un placebo de cero no garantiza un sesgo de cero.

## Demostración
### 1. El sesgo
En la demostración de la doble resta, el cambio del grupo 1 es $\text{ATT}+\Delta^0_1$ y el del grupo 0, $\Delta^0_0$. Réstalos sin suponer que son iguales. **Queda probado (a).**
:::usa did
Paso 1: sumar y restar $Y_{i1}(0)$.
:::
### 2. Dos escalas a la vez
Sin programa, el grupo 0 pasa de $c$ a $c+\Delta$. Paralelas en soles lleva al grupo 1 a $a+\Delta$. Paralelas en porcentaje lo lleva a $a\cdot\tfrac{c+\Delta}c=a+\tfrac ac\Delta$. Las dos cosas a la vez piden
$$\Delta\Bigl(1-\frac ac\Bigr)=0$$
o sea, $\Delta=0$ o $a=c$. **Queda probado (b).**
:::cuenta De 10 y 12
El grupo 0 sube de 12 a 14. En soles, el contrafactual del otro es 12. En porcentaje, $10\cdot\tfrac{14}{12}=11.67$.
:::
:::nota La consecuencia
Elegir entre soles y logaritmos es elegir el supuesto. Hazlo antes de ver los resultados.
:::
### 3. El placebo
Con dos momentos previos no hay programa, así que $\text{ATT}=0$ en (a) y queda solo la diferencia de tendencias de ese período, $d$. Si se mantiene, es también el sesgo de después. Para lo segundo basta un caso: grupos que iban iguales hasta que, el mismo año del programa, cerró una fábrica en uno de los dos. **Queda probado (c).**

## Un ejemplo resuelto
Ingreso mensual, en soles.

| | Hace dos años | Antes | Después |
|---|---|---|---|
| Con programa | 760 | 800 | 900 |
| Sin programa | 1000 | 1040 | 1090 |

**La doble resta:** $(900-800)-(1090-1040)=50$ soles.

**El placebo:** $(800-760)-(1040-1000)=0$. En soles, venían iguales.

**En porcentaje:** antes, uno subía 5.3 % y el otro, 4 %. No venían iguales. Después, 12.5 % contra 4.8 %.

El efecto existe en las dos escalas y su tamaño cambia. Lo honesto es escoger una por razones de fondo (¿los sueldos suben por montos o por porcentajes?) y mostrar la otra.

## Problemas
### Venían distinto
Antes del programa, el grupo tratado crecía 1.5 puntos más por año que el otro. La doble resta de un año da 4. Si esa diferencia seguía, ¿cuál es el efecto?
:::respuesta 2.5
Correcto.
:::
:::si 5.5
El grupo ya venía creciendo más: hay que quitarlo.
:::
:::si 4
Eso supone que la diferencia de tendencias desapareció justo ese año.
:::
:::pista
Usa (a) con $\Delta^0_1-\Delta^0_0=1.5$.
:::
:::solución
$4-1.5=2.5$. Es otro supuesto, que la diferencia siguiera igual. Dilo.
:::
### Dos contrafactuales
Los que no recibieron pasan de 200 a 260. Los que recibieron, de 100 a 145. ¿Cuál es el efecto si se suponen paralelas en porcentaje?
:::respuesta 15
Correcto. En soles sale −15: cambia hasta el signo.
:::
:::si -15
Ese es en soles.
:::
:::pista
Sin programa, $100\cdot1.3$.
:::
:::solución
$145-130=15$. En soles, $145-160=-15$.
:::
### ¿Cuál es buena señal?
¿Cuál de estos argumentos ayuda más a creer en tendencias paralelas?
:::opciones
- Los distritos se eligieron por orden alfabético y venían moviéndose juntos seis años :: Correcto. Se sabe cómo se eligió, y el pasado acompaña.
- La prueba de tendencias previas dio p = 0.30 :: Puede ser falta de muestra.
- Los dos grupos tenían el mismo nivel antes :: El nivel no es la tendencia, aunque ayuda en (b).
:::
:::pista
¿Cuál explica por qué unos recibieron y otros no?
:::
:::solución
La primera.
:::
### Los que venían cayendo
Un programa de empleo se da a quienes tuvieron un mal año. Los ingresos de un mal año suelen recuperarse solos. ¿Hacia dónde se equivoca la doble resta?
:::opciones
- Sale de más :: Correcto. Habrían subido más que los otros aun sin programa.
- Sale de menos :: ¿Qué signo tiene $\Delta^0_1-\Delta^0_0$?
- No se equivoca, porque se restan los niveles :: Lo que falla es el cambio.
:::
:::pista
Piensa en lo que habría pasado sin programa.
:::
:::solución
La primera. Se ve en los datos: el grupo tratado cae justo antes de entrar.
:::
### Un tercer grupo
En los distritos con programa, los mayores de 65 no podían recibirlo. ¿Cómo usarías su cambio para revisar o corregir la doble resta?
:::pista
Haz la misma doble resta con ellos.
:::
:::solución
Si para los mayores la doble resta no da cero, algo distinto pasaba en esos distritos. Como revisión, es un placebo. Como corrección, réstala: es la **triple diferencia**, que supone que lo que torcía las tendencias afectó igual a mayores y jóvenes.
:::

## Cuándo no vale
- **No pasar la prueba es informativo. Pasarla, poco.** Además, publicar solo cuando se pasa sesga lo que se publica.
- **Agregar controles que el programa cambió** estropea el supuesto en vez de arreglarlo.
- **Si la composición de los grupos cambia,** porque la gente se muda por el programa, cambian los promedios sin que cambie nadie.

## En R
```r
dd <- function(t1, t0, c1, c0) c(soles = (t1 - t0) - (c1 - c0),
                                 porcentaje = t1 - t0 * c1 / c0)
dd(145, 100, 260, 200)        # -15 15
dd(800, 760, 1040, 1000)      # placebo: 0 y 9.6
```

## Para el informe
"El resultado supone que, sin el programa, los ingresos de ambos grupos habrían crecido en el mismo monto. En los dos años previos lo hicieron. Con el supuesto en porcentajes, el efecto es de 62 soles."

## Dónde leerlo
- Roth (2022), sobre <a href="https://www.aeaweb.org/doi/10.1257/aeri.20210236" target="_blank" rel="noreferrer">los peligros de probar las tendencias previas</a>, en inglés.
- La <a href="https://arxiv.org/pdf/2503.13323v3" target="_blank" rel="noreferrer">guía de Baker y otros</a> escribe el supuesto con cuidado.

## Explícalo sin mirar
1. Sobre qué camino habla el supuesto y por qué no se ve.
1. Por qué no puede cumplirse en soles y en porcentaje a la vez.
1. Qué dice y qué no dice un placebo de cero.
1. Dos razones por las que un grupo podría venir creciendo más.
