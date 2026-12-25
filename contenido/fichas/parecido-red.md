---
en: homophily, EI index
simbolos: ["c", "p", "EI"]
alias: [homofilia, homophily, índice EI, EI index, segregación en una red, los iguales se juntan, cada oveja con su pareja, vínculos entre grupos]
preguntas: ["¿La gente se junta con los que se le parecen?", "¿Un índice EI de -0.4 es mucha homofilia?"]
respuesta: "Se cuentan los vínculos entre grupos distintos y se comparan con los que habría al azar. Sin esa comparación, un grupo grande siempre parece cerrado."
formula: |
  $$2\cdot\n{1}{0.80}\cdot\n{2}{0.20}=\n{3}{32\,\%}$$
  1 arriba | parte del grupo grande
  2 abajo | parte del grupo chico
  3 arriba | vínculos mixtos esperados al azar
  lee | dos por cero punto ocho por cero punto dos da treinta y dos por ciento.
figura: parecido-red
calculadora: parecido-red
apuesta:
  p: "En un colegio, el 90 % habla castellano en casa y el 10 %, quechua. Las amistades se forman al azar. ¿Qué parte es entre los dos grupos?"
  o: ["18 %", "50 %", "10 %"]
  x: "Casi todo el mundo con quien hacerse amigo es del grupo grande."
confunde:
  - [contagio-parecido, "Ahí se pregunta por qué los contactos se parecen. Aquí, cuánto."]
  - [contactos-comun, "**\"Si la red es cerrada, hay homofilia.\"** Un grupo cerrado puede ser mixto."]
---
## Notación
Un colegio con 80 % de alumnos de la ciudad y 20 % de alumnos del campo. Se registran 200 amistades, y 60 son entre alguien de la ciudad y alguien del campo. Son datos inventados.

- $p$ | **Qué parte es del primer grupo.** | $0.80$
- $c$ | **Qué parte de los vínculos es mixta,** entre los dos grupos. | $60/200=0.30$
- $EI$ | **El índice EI:** la parte de vínculos mixtos menos la parte de vínculos dentro del grupo. | $0.30-0.70=-0.40$

## Definición y supuestos
El índice EI resta los vínculos **externos** y los **internos**, y divide entre todos. Va de $-1$, si nadie se junta con el otro grupo, a $1$, si todos los vínculos son mixtos.

**Al azar** quiere decir que las dos personas de un vínculo son como dos sorteos independientes: cada una es del primer grupo con probabilidad $p$.

Se supone que:
1. Hay dos grupos y cada persona está en uno.
1. La red es grande, así que sacar a una persona no cambia los porcentajes.
1. En los dos grupos se tiene, en promedio, el mismo número de contactos.

## Teorema
### a. Vínculos mixtos al azar
$$c=2\,p\,(1-p)$$
### b. El índice y los vínculos mixtos
$$EI=2c-1$$
### c. El índice al azar no es cero
:::anota
$$EI=-(\n{1}{2p-1})^2$$
1 abajo | distancia a mitad y mitad, por dos
:::
Es negativo siempre que los grupos no midan lo mismo, aunque nadie prefiera a nadie.

## Demostración
**El plan.** (a) suma los dos órdenes en que sale un vínculo mixto. (b) usa que lo interno y lo externo suman todo. (c) junta las dos.

### 1. Dos órdenes
La primera persona es de la ciudad y la segunda del campo, con probabilidad $p(1-p)$. O al revés, con la misma probabilidad. Suman $2p(1-p)$. **Queda probado (a).**
:::casas
$0.8\cdot0.2=0.16$ por cada orden. En total, 32 %. En el colegio hay 30 %.
:::
### 2. Lo de afuera menos lo de adentro
La parte interna es $1-c$. Entonces $EI=c-(1-c)=2c-1$. **Queda probado (b).**
:::casas
$2\cdot0.30-1=-0.40$.
:::
### 3. Juntar
Se pone (a) en (b): $EI=4p(1-p)-1=4p-4p^2-1$. Eso es $-(4p^2-4p+1)$, y lo de adentro es el cuadrado de $2p-1$. **Queda probado (c).**
:::casas
$-(2\cdot0.8-1)^2=-0.36$. El colegio tiene $-0.40$: casi lo que daría el azar.
:::
:::cuenta Grupos iguales
Con mitad y mitad, $2p-1=0$ y el índice esperado es 0. Es el único caso en que cero quiere decir "sin preferencia".
:::

## Un ejemplo resuelto
Dos colegios registran las amistades de sus alumnos. Los dos tienen un índice EI de $-0.40$: 30 % de amistades mixtas.

| | Colegio A | Colegio B |
|:--|--:|--:|
| Alumnos de la ciudad | 80 % | 50 % |
| Amistades mixtas | 30 % | 30 % |
| Mixtas esperadas al azar | 32 % | 50 % |
| Observadas entre esperadas | **0.94** | **0.60** |

:::anota
$$\frac{\n{1}{30}}{\n{2}{50}}=0.60$$
1 arriba | amistades mixtas que hay en B
2 abajo | las que habría al azar
:::

**El mismo índice cuenta dos historias.** En A, los alumnos se juntan casi como si nadie mirara de dónde viene el otro. En B faltan 4 de cada 10 amistades mixtas. Un taller de integración tiene algo que hacer en B.

## Problemas
### Mixtos esperados
Una institución tiene 70 % de mujeres. Si los vínculos se formaran al azar, ¿qué porcentaje sería entre una mujer y un hombre?
:::respuesta 42 %
Correcto.
:::
:::si 21
Ese es uno de los dos órdenes. Falta el otro.
:::
:::si 30
Esa es la parte de hombres. Un vínculo tiene dos personas.
:::
:::si 50
Eso pasaría con mitad y mitad.
:::
:::pista
$2\cdot0.7\cdot0.3$.
:::
:::solución
$42\,\%$.
:::
### Índice esperado
En una red, el 90 % es de un mismo distrito. ¿Cuánto sería el índice EI si los vínculos fueran al azar?
:::respuesta -0.64 0.005
Correcto.
:::
:::si 0
Cero solo se espera con grupos iguales.
:::
:::si 0.64
Falta el signo. Con grupos desiguales hay más vínculos internos.
:::
:::si -0.8
Falta elevar al cuadrado.
:::
:::pista
$-(2\cdot0.9-1)^2$.
:::
:::solución
$-(0.8)^2=-0.64$. Un informe diría "red muy cerrada", y no habría ninguna preferencia.
:::
### Con quién se compara
El 85 % de los amigos de Marta son mujeres. Ella estudia enfermería, donde el 85 % son mujeres. ¿Marta prefiere a las mujeres?
:::opciones
- No se nota: tiene la mezcla de su facultad :: Correcto. Frente a su facultad, no hay diferencia con el azar.
- Sí, 85 % es mucho más que la mitad :: La mitad sería la comparación si en su facultad hubiera mitad y mitad.
- Sí, porque eligió enfermería :: Puede ser otra razón. Sus amistades no la muestran.
:::
:::pista
¿A quién puede conocer Marta en un día normal?
:::
:::solución
Hay dos filtros: a quién se puede conocer y a quién se elige. La comparación con la facultad mide solo el segundo. El primero se mide comparando la facultad con la ciudad.
:::
### Nunca más de la mitad
Demuestra que, al azar, los vínculos mixtos entre dos grupos no pasan de 50 %.
:::pista
Usa (b) y (c).
:::
:::solución
De (b), $c=(EI+1)/2$. De (c), al azar $EI$ es menos un cuadrado, así que no pasa de cero. Entonces $c\le1/2$, y es igual solo si $p=1/2$. Una red con más de la mitad de vínculos mixtos busca al otro grupo, como la de las parejas de baile.
:::

## Cuándo no vale
- **Si un grupo tiene más contactos que el otro,** en lugar de $p$ se usa la parte de los contactos que es de ese grupo.
- **Con pocas personas,** la fórmula se corrige: se multiplica por $n/(n-1)$, porque nadie se vincula consigo mismo.
- **"Al azar" depende del lugar.** Si las aulas ya están separadas, se compara dentro de cada aula.
- **No dice la causa.** Pueden preferirse, o puede que el bus separe sus horarios: [[contagio-parecido]].

## En R
```r
p <- c(0.8, 0.5); mixtos <- 0.30
esperado <- 2 * p * (1 - p); esperado                # 0.32 y 0.50
mixtos / esperado                                    # 0.94 y 0.60
2 * mixtos - 1                                       # -0.40
-(2 * 0.9 - 1)^2                                     # -0.64
```

## Para el informe
"El 30 % de las amistades une a alumnos de la ciudad y del campo. Si se formaran al azar, sería el 32 %. No se observa que los grupos se eviten."

## Dónde leerlo
<a href="https://bookdown.org/omarlizardo/_main/" target="_blank" rel="noreferrer">El libro abierto de Omar Lizardo</a> presenta el índice EI y otras medidas en el capítulo 4. <a href="https://www.cs.cornell.edu/home/kleinber/networks-book/networks-book-ch04.pdf" target="_blank" rel="noreferrer">Easley y Kleinberg</a> explican la comparación con el azar en el suyo. En inglés.

## Explícalo sin mirar
1. Por qué los vínculos mixtos al azar llevan un 2.
1. Por qué el índice sale negativo sin que nadie prefiera a nadie.
1. Con qué se compara una red real.
:::modelo Por qué el índice sale negativo sin que nadie prefiera a nadie.
Si un grupo es casi todo el colegio, casi todas las personas que alguien puede conocer son de ese grupo. La mayoría de vínculos queda dentro solo por el tamaño. El índice cuenta esos vínculos como si fueran una elección.
- El grupo grande llena la red.
- Eso no es una preferencia.
- Se resta lo esperado al azar.
falta | Leer el índice EI sin decir cuánto mide cada grupo.
:::
