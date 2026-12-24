---
en: parallel trends assumption
simbolos: ["Δ⁰"]
alias: [tendencias paralelas, supuesto de tendencias paralelas, parallel trends, tendencias previas, pre-trends, tendencias comunes, placebo, supuesto de diferencias en diferencias]
preguntas: ["¿Cómo sé si las tendencias eran paralelas?", "¿El supuesto de tendencias paralelas se puede probar?"]
respuesta: "Es el supuesto de que, sin el programa, los dos grupos habrían cambiado igual. No se puede observar."
formula: |
  $$\n{1}{E(\text{DD})-\text{ATT}}=\n{2}{\Delta^0_1}-\n{3}{\Delta^0_0}$$
  1 abajo | cuánto se equivoca la doble resta
  2 arriba | lo que habría cambiado el grupo con programa
  3 abajo | lo que cambió el otro
  lee | el sesgo es lo que habría cambiado el grupo sin el programa menos lo que cambió el otro.
figura: paralelas
apuesta:
  p: "Cinco años antes del programa, los dos grupos subían igual. ¿Queda probado que habrían seguido igual después?"
  o: ["No, da confianza y no lo prueba", "Sí", "Sí, si la prueba no sale significativa"]
  x: "El supuesto habla de después. Y una prueba no significativa puede ser falta de muestra."
confunde:
  - [no-es-no, "**\"Si los grupos iban iguales antes, está probado que habrían seguido iguales.\"** Es falso. Da confianza, pero el supuesto habla de después. Además, no rechazar que las tendencias previas sean iguales no prueba que lo sean."]
  - [did, "La resta se puede hacer siempre. Que sea un efecto depende de este supuesto."]
---
## Notación
:::anota
$$\n{1}{\Delta}^{\n{2}{0}}_{\n{3}{1}}$$
1 abajo | un cambio: después menos antes
2 arriba | sin programa
3 abajo | el grupo que sí lo recibió
:::

- $\Delta^0_1$ | **Cuánto habría cambiado el grupo 1 sin programa.** No se ve. |
- $\Delta^0_0$ | **Cuánto cambió el grupo 0.** Se ve. | $2$
- $a,\;c$ | **Los niveles de partida** de los grupos 1 y 0, sin programa. | $10$ y $12$
- $d$ | **La diferencia de tendencias por período,** si es constante. |
- $\text{DD}_{-1}$ | **La doble resta con dos momentos previos.** También se le dice **placebo**. | debería ser $0$
- $\Delta$ | **El cambio común sin programa.** Solo aparece en el paso 2. | $2$

## Definición y supuestos
**Tendencias paralelas** quiere decir:
:::anota
$$\n{1}{\Delta^0_1}=\n{2}{\Delta^0_0}$$
1 arriba | esto no lo vio nadie
2 abajo | esto sí está en tus datos
:::
Se suponen, además, que nadie se anticipa y que no hay derrames.

Es una afirmación sobre algo que no ocurrió. Los datos no la prueban, y hay que defenderla con lo que se sabe del lugar y del programa.

## Teorema
### a. Sesgo de la doble resta
:::anota
$$\n{1}{E(\text{DD})}=\n{2}{\text{ATT}}+(\n{3}{\Delta^0_1-\Delta^0_0})$$
1 arriba | lo que calculas, en promedio
2 abajo | lo que quieres
3 arriba | el sesgo, si no cambiaban igual
:::
### b. Dependencia de la escala
Si las tendencias son paralelas en soles y también en porcentaje, entonces los dos grupos partían del mismo nivel, o no cambió nada.
### c. Alcance del placebo
Si la diferencia de tendencias es $d$ en cada período, antes y después, el placebo tiene promedio $d$, igual al sesgo. Y un placebo de cero no garantiza un sesgo de cero.

## Demostración
**El plan.** Se repite la demostración de la doble resta sin usar el supuesto, y lo que no se cancela es el sesgo. (b) escribe la condición en soles y en porcentaje, y pide las dos a la vez. (c) aplica (a) a dos momentos previos, y un contraejemplo muestra qué no puede asegurar el placebo.

### 1. Sesgo
En la demostración de la doble resta, cada grupo cambia por su lado. Réstalos sin suponer que habrían cambiado igual:
:::anota
$$E(\text{DD})=(\n{1}{\text{ATT}+\Delta^0_1})-\n{2}{\Delta^0_0}$$
1 arriba | cambio del grupo con programa
2 abajo | cambio del otro: ya no se cancela
:::
**Queda probado (a).**
:::usa did a
Paso 1: sumar y restar $Y_{i1}(0)$.
:::
:::cuenta Un caso con sesgo
El efecto es 3. Sin programa, el grupo 1 habría subido 3 y el otro sube 2. La doble resta da $(3+3)-2=4$: un punto de más.
:::
### 2. Paralelas en dos escalas
Sin programa, el grupo 0 pasa de $c$ a $c+\Delta$. Paralelas en soles lleva al grupo 1 a $a+\Delta$. Paralelas en porcentaje lo lleva a $a\cdot\tfrac{c+\Delta}c=a+\tfrac ac\Delta$. Las dos cosas a la vez piden
:::anota
$$\n{1}{\Delta}\,\Bigl(\n{2}{1-\frac ac}\Bigr)=0$$
1 arriba | o nadie cambió
2 abajo | o partían del mismo nivel, $a=c$
:::
**Queda probado (b).**
:::cuenta De 10 y 12
El grupo 0 sube de 12 a 14. En soles, el contrafactual del otro es 12. En porcentaje, $10\cdot\tfrac{14}{12}=11.67$.
:::
:::nota Elección de la escala
Elegir entre soles y logaritmos es elegir el supuesto. Hazlo antes de ver los resultados.
:::
### 3. Placebo
Usa (a) con dos momentos previos:
:::anota
$$E(\text{DD}_{-1})=\n{1}{0}+\n{2}{d}$$
1 arriba | todavía no hay programa, ni efecto
2 abajo | lo que ya se venían separando
:::
Si $d$ se mantiene, es también el sesgo de después. Para lo segundo basta un caso: grupos que iban iguales hasta que, el mismo año del programa, cerró una fábrica en uno de los dos. **Queda probado (c).**
:::cuenta Una brecha que crece
Si la distancia entre los grupos crece 1 punto por período, el placebo da 1. Ese mismo punto se suma al efecto.
:::

## Un ejemplo resuelto
Ingreso mensual, en soles.

| | Hace dos años | Antes | Después |
|---|---|---|---|
| Con programa | 760 | 800 | 900 |
| Sin programa | 1000 | 1040 | 1090 |

**La doble resta:**
:::anota
$$\n{1}{(900-800)}-\n{2}{(1090-1040)}=50$$
1 arriba | con programa subieron 100 soles
2 abajo | sin programa, 50
:::

**El placebo,** la misma cuenta un período antes:
:::anota
$$\n{1}{(800-760)}-\n{2}{(1040-1000)}=0$$
1 arriba | subieron 40
2 abajo | también 40
:::
En soles, venían iguales.

**En porcentaje:** antes, uno subía 5.3 % y el otro, 4 %. No venían iguales. Después, 12.5 % contra 4.8 %.

El efecto existe en las dos escalas y su tamaño cambia. Conviene escoger una por razones de fondo, como si los sueldos suben por montos o por porcentajes, y mostrar la otra.

## Problemas
### Efecto con tendencias distintas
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
### Efecto con paralelas en porcentaje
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
:::anota
$$145-\n{1}{100}\cdot\n{2}{1.3}=15$$
1 arriba | donde empezaron
2 abajo | lo que crecieron los demás: 260 entre 200
:::

En soles, $145-160=-15$.
:::
### Argumento a favor de tendencias paralelas
¿Cuál de estos argumentos ayuda más a creer en tendencias paralelas?
:::opciones
- Los distritos se eligieron por orden alfabético :: Correcto. Se sabe cómo se eligió. Además, venían cambiando igual durante seis años.
- La prueba de tendencias previas dio p = 0.30 :: Puede ser falta de muestra.
- Los dos grupos tenían el mismo nivel antes :: El nivel no es la tendencia, aunque ayuda en (b).
:::
:::pista
¿Cuál explica por qué unos recibieron y otros no?
:::
:::solución
La primera.
:::
### Ingresos que caen antes del programa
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
### Triple diferencia
En los distritos con programa, los mayores de 65 no podían recibirlo. ¿Cómo usarías su cambio para revisar o corregir la doble resta?
:::pista
Haz la misma doble resta con ellos.
:::
:::solución
Si para los mayores la doble resta no da cero, algo distinto pasaba en esos distritos. Como revisión, es un placebo. Como corrección, réstala: es la **triple diferencia**, que supone que lo que hacía distintas las tendencias afectó igual a mayores y jóvenes.
:::

## Cuándo no vale
- **La prueba de tendencias previas informa más cuando falla que cuando se pasa.** Además, publicar solo cuando se pasa sesga lo que se publica.
- **Agregar controles que el programa cambió** puede hacer que el supuesto deje de cumplirse.
- **Si la composición de los grupos cambia,** porque la gente se muda por el programa, cambian los promedios sin que cambie nadie.

## En R
```r
dd <- function(t1, t0, c1, c0) c(soles = (t1 - t0) - (c1 - c0),
                                 porcentaje = t1 - t0 * c1 / c0)
dd(145, 100, 260, 200)        # -15 15
dd(800, 760, 1040, 1000)      # placebo: 0 y 9.6
```

## Para el informe
:::anota
"El resultado supone que, {1:sin el programa}, los ingresos de ambos grupos habrían crecido en el mismo monto. En los dos años previos lo hicieron. Con el supuesto en porcentajes, el efecto es de {2:62 soles}."
1 arriba | se dice claro qué hay que creer
2 abajo | en montos eran 50
:::

## Dónde leerlo
- Roth (2022), sobre <a href="https://www.aeaweb.org/doi/10.1257/aeri.20210236" target="_blank" rel="noreferrer">los peligros de probar las tendencias previas</a>, en inglés.
- La <a href="https://arxiv.org/pdf/2503.13323v3" target="_blank" rel="noreferrer">guía de Baker y otros</a> escribe el supuesto con cuidado.

## Explícalo sin mirar
1. Sobre qué camino habla el supuesto y por qué no se ve.
1. Por qué no puede cumplirse en soles y en porcentaje a la vez.
1. Qué dice y qué no dice un placebo de cero.
1. Dos razones por las que un grupo podría venir creciendo más.
