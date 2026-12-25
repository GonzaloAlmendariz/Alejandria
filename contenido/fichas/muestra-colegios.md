---
en: school-based sample, intact classes
simbolos: [t, a, "ρ"]
alias: [muestra de colegios, encuesta en colegios, evaluación de aprendizajes, prueba nacional, aulas completas, TIMSS, evaluación muestral, school survey, intact classroom]
preguntas: ["¿Cómo armo una muestra de alumnos?", "¿Más alumnos por colegio o más colegios?", "¿Por qué se toma el aula completa?"]
respuesta: "Se sortean colegios según su tamaño y, en cada uno, un aula completa. Los alumnos quedan con pesos casi iguales, y la precisión depende de cuántos colegios hay."
formula: |
  $$n_{\text{ef}}=\frac{\n{1}{a\,t}}{1+\n{2}{(t-1)}\,\n{3}{\rho}}$$
  1 arriba | colegios por alumnos de cada aula
  2 abajo | los demás alumnos del aula
  3 arriba | cuánto se parecen entre ellos
  lee | los alumnos evaluados, entre lo que se pierde porque los de un aula se parecen.
figura: muestra-colegios
apuesta:
  p: "Tienes 100 colegios con un aula de 25. Puedes agregar una segunda aula en cada uno, o 25 colegios más. ¿Qué mejora más la precisión?"
  o: ["25 colegios más", "Una segunda aula", "Da lo mismo"]
  x: "Los alumnos de un mismo colegio se parecen. La segunda aula repite buena parte de lo que ya sabías, y cuesta 2500 pruebas más."
confunde:
  - [conglomerados, "**\"Evalué a 4000 alumnos, así que el margen es de 1.5 puntos.\"** Es falso. Son 150 colegios, y por eso valen como unos cientos de alumnos sueltos. Aquí se ve además cómo se sortean colegio y aula para que los pesos salgan parejos."]
---
## Notación
Un distrito tiene cuatro colegios con quinto de primaria. Se sortean dos.

| Colegio | Alumnos | Aulas | Por aula |
|:--|--:|--:|--:|
| Alfa | 100 | 4 | 25 |
| Beta | 200 | 8 | 25 |
| Gama | 300 | 10 | 30 |
| Delta | 400 | 16 | 25 |

- $a$ | **Colegios que se sortean.** | $2$
- $M_i$ | **Alumnos del grado** en el colegio $i$. | $300$, en Gama
- $M$ | **Alumnos del grado en todo el distrito.** | $1000$
- $K_i$ | **Aulas** de ese grado en el colegio $i$. | $10$, en Gama
- $t_i$ | **Alumnos por aula** en el colegio $i$. Es $M_i/K_i$. | $30$, en Gama
- $t$ | **Alumnos por aula,** cuando se toma igual en todos. | $25$

### Símbolos de fichas anteriores
- $\rho$ | **Correlación entre alumnos de la misma aula.** Se lee "ro". | $0.2$
- $\pi$ | **La probabilidad** de que un alumno entre en la muestra. | $0.05$
- $n_{\text{ef}}$ | **Muestra efectiva:** a cuántos alumnos sueltos equivale. |

:::anota
$$t_{\text{Gama}}=\frac{\n{1}{300}}{\n{2}{10}}=30$$
1 arriba | alumnos del grado
2 abajo | aulas del grado
:::

## Definición y supuestos
El diseño tiene dos pasos:

1. Se sortean $a$ colegios con probabilidad proporcional a sus alumnos del grado.
1. En cada uno se sortea **un aula completa.** Se evalúa a todos sus alumnos.

Tomar el aula completa molesta menos al colegio y evita que alguien elija a quién evaluar.

Se supone que:
1. Ningún colegio es tan grande que $aM_i/M$ pase de 1. Si alguno lo es, entra seguro y se trata aparte.
1. Las aulas de un colegio tienen un tamaño parecido. Las muy chicas se juntan antes de sortear.
1. Para la parte (b), todas las aulas tienen $t$ alumnos.

## Teorema
### a. La probabilidad depende solo del tamaño del aula
:::anota
$$\pi=\frac{a}{M}\cdot\n{1}{t_i}$$
1 abajo | el tamaño del colegio ya no está
:::
### b. Muestra efectiva
:::anota
$$n_{\text{ef}}=\frac{a\,t}{\n{1}{1+(t-1)\rho}}$$
1 abajo | efecto de diseño
:::
### c. Un techo que solo suben los colegios
:::anota
$$n_{\text{ef}}<\frac{\n{1}{a}}{\n{2}{\rho}}$$
1 arriba | colegios
2 abajo | parecido dentro del aula
:::

## Demostración
**El plan.** Para (a) se multiplican los dos sorteos y se cancela el tamaño del colegio. (b) es el efecto de diseño de un conglomerado, que aquí es el aula. (c) sale de comparar (b) con lo que pasaría con aulas enormes.

### 1. Dos sorteos seguidos
:::anota
$$\pi=\n{1}{\frac{a\,M_i}{M}}\cdot\n{2}{\frac1{K_i}}=\frac aM\cdot\frac{M_i}{K_i}$$
1 abajo | que salga su colegio
2 arriba | que salga su aula
:::
El último cociente es $t_i$. **Queda probado (a).**
:::usa condicional
Para que ocurran dos cosas seguidas se multiplica la probabilidad de la primera por la de la segunda, dado que ocurrió la primera.
:::
:::cuenta En los cuatro colegios
Alfa: $0.2\cdot\tfrac14=0.05$. Beta: $0.4\cdot\tfrac18=0.05$. Gama: $0.6\cdot\tfrac1{10}=0.06$. Delta: $0.8\cdot\tfrac1{16}=0.05$. Solo Gama difiere, porque tiene aulas de 30.
:::
### 2. El aula como conglomerado
Hay $a$ aulas con $t$ alumnos: $at$ en total. Los de una misma aula tienen correlación $\rho$, así que la varianza del promedio se multiplica por $1+(t-1)\rho$. Dividir $at$ entre ese número da la muestra efectiva. **Queda probado (b).**
:::usa deff
El efecto de diseño de grupos de $t$ con correlación $\rho$ es $1+(t-1)\rho$.
:::
:::cuenta Con 150 colegios, aulas de 25 y $\rho=0.2$
$150\cdot25=3750$ alumnos. El efecto es $1+24\cdot0.2=5.8$. Equivalen a $3750/5.8=646.6$.
:::
### 3. El techo
Como $\rho$ es menor que 1, $1-\rho$ es positivo:
:::anota
$$\n{1}{t\rho}<\n{2}{1-\rho}+t\rho=1+(t-1)\rho$$
1 abajo | se le suma algo positivo
2 arriba | lo que se suma
:::
Se divide entre $\rho\,[1+(t-1)\rho]$ y queda $\dfrac{t}{1+(t-1)\rho}<\dfrac1\rho$. Al multiplicar por $a$, **queda probado (c).**
:::usa icc ficha
La correlación entre dos miembros del mismo grupo es menor que 1, salvo que sean idénticos.
:::
:::cuenta Con 150 colegios y $\rho=0.2$
El techo es $150/0.2=750$. Con aulas de 25 ya se llega a 647, y con aulas de 50, a 694.
:::

## Un ejemplo resuelto
Son datos inventados. Una región quiere un puntaje promedio con error estándar de 0.05 desviaciones estándar. Las aulas tienen 25 alumnos y $\rho=0.2$.

**Cuántos alumnos sueltos harían falta:** el error estándar es $1/\sqrt{n_{\text{ef}}}$, en desviaciones estándar.
:::anota
$$n_{\text{ef}}=\frac1{\n{1}{0.05}^2}=400\qquad a=\frac{\n{2}{400\cdot5.8}}{25}=92.8$$
1 abajo | el error que acepta
2 arriba | alumnos que hay que evaluar
:::
**Son 93 colegios.** Con reserva para los que no participen, unos 105.

**Con dos aulas por colegio** harían falta, si las dos se parecen igual, $400\cdot(1+49\cdot0.2)/50=86.4$: 87 colegios y casi el doble de pruebas.

**En la práctica.** El estudio internacional TIMSS pide un error de hasta 0.035 desviaciones estándar. Suele necesitar 150 colegios y 4000 alumnos por grado, con colegios ordenados por región y tipo antes de sortear, que ayuda a la precisión. También pone límites a lo que falta: hasta 5 % de alumnos excluidos, y al menos 85 % de colegios y 85 % de alumnos.

## Problemas
### Muestra efectiva de un estudio
Se evalúan 60 colegios, con un aula de 21 alumnos en cada uno. La correlación es 0.25. ¿A cuántos alumnos sueltos equivalen?
:::respuesta 210
Correcto.
:::
:::si 1260
Esos son los alumnos evaluados. Los de una misma aula se parecen.
:::
:::si 201.6
Usaste 21 en el efecto de diseño. Cada alumno se parece a los otros 20.
:::
:::si 240
Ese es el techo, con aulas enormes.
:::
:::pista
El efecto de diseño es $1+20\cdot0.25$.
:::
:::solución
$$\frac{60\cdot21}{1+20\cdot0.25}=\frac{1260}{6}=210$$
:::
### Colegios para llegar a una precisión
Hace falta una muestra efectiva de 300. Las aulas tienen 26 alumnos y $\rho=0.2$. ¿Cuántos colegios se sortean?
:::respuesta 70
Correcto.
:::
:::si 12
Dividiste 300 entre 26, como si los alumnos de un aula no se parecieran.
:::
:::si 60
Ese es el mínimo con aulas enormes, $300\cdot0.2$. Con 26 alumnos hacen falta más.
:::
:::pista
El efecto de diseño es $1+25\cdot0.2=6$.
:::
:::solución
$$\frac{300\cdot6}{26}=69.2$$
Se redondea hacia arriba: 70.
:::
### Aula elegida por el director
En un colegio sorteado, el director propone evaluar "a quinto B, que es la más tranquila". ¿Qué haces?
:::opciones
- Sortear el aula de la lista completa y explicarle por qué :: Correcto. Si elige él, entran las aulas que mejor lo dejan.
- Aceptar, porque el colegio ya se sorteó :: El sorteo tiene dos pasos. El segundo también cuenta.
- Evaluar quinto B y además otra sorteada :: Quinto B seguiría entrando por ser tranquila. Se usa solo la sorteada.
:::
:::pista
¿Qué probabilidad de salir tenía el aula más difícil?
:::
:::solución
La primera. Conviene pedir la lista de aulas antes y llegar con el sorteo hecho.
:::
### Dos maneras de crecer
Hay dinero para 40 aulas más. La correlación es alta, 0.4. ¿Qué conviene?
:::opciones
- Cuarenta colegios nuevos con un aula cada uno :: Correcto. Con esa correlación, los colegios de la muestra ya dieron casi todo lo que podían dar.
- Una segunda aula en 40 colegios que ya están :: Sube los alumnos y casi nada la muestra efectiva. Sirve para otra pregunta: cuánto difieren las aulas de un colegio.
- Da lo mismo, son 40 aulas :: Las aulas de un mismo colegio comparten director, barrio y alumnado.
:::
:::pista
Mira el techo, $a/\rho$. ¿Qué lo mueve?
:::
:::solución
La primera. El techo crece con los colegios y no con los alumnos de cada uno.
:::

## Cuándo no vale
- **La lista es vieja.** Si las matrículas cambiaron, $M_i$ no es el de hoy, y los pesos dejan de ser parejos. Se calculan con las matrículas del día.
- **Colegios de una sola aula con pocos alumnos.** Son muchos en zonas rurales. Se separan en un estrato, porque a esta regla casi no le tocan.
- **Faltan los que faltan.** Los alumnos ausentes el día de la prueba suelen rendir menos. Se programa otra fecha.
- **Un aula no describe a su docente.** Con un aula por colegio no se separa el efecto del colegio del efecto del aula.
- **El colegio que no acepta se reemplaza por uno decidido antes,** y se informa cuántos fueron. Ve [[reemplazos]].

## En R
```r
colegios <- data.frame(M = c(100, 200, 300, 400), K = c(4, 8, 10, 16))
with(colegios, 2 * M / sum(M) * 1 / K)                      # 0.05 0.05 0.06 0.05
nef <- function(a, t, rho) a * t / (1 + (t - 1) * rho)
round(c(aulas_25 = nef(150, 25, .2), aulas_50 = nef(150, 50, .2), techo = 150 / .2), 1)   # 646.6 694.4 750
ceiling(1 / .05^2 * (1 + 24 * .2) / 25)                     # 93 colegios
```

## Para el informe
:::anota
"Se evaluó a {1:2325 alumnos de 93 colegios}, sorteados según su matrícula, con un aula completa en cada uno. {2:Por el parecido entre alumnos de un aula, equivalen a unos 400}."
1 arriba | colegios y alumnos, siempre los dos
2 abajo | lo que explica el margen
:::

## Dónde leerlo
- <a href="https://timss2023.org/wp-content/uploads/2024/10/T23_TR_Chap3.pdf" target="_blank" rel="noreferrer">TIMSS 2023, diseño de la muestra</a>, abierto y en inglés. Los dos sorteos, los reemplazos y qué se exige a cada país.
- @lohr(5.3) trata el sorteo en dos etapas, y @lohr(6.2), el sorteo según el tamaño.

## Explícalo sin mirar
1. Por qué el tamaño del colegio desaparece de la probabilidad de un alumno.
1. Qué alumnos quedan con un peso distinto, y por qué.
1. Por qué 4000 alumnos pueden valer como 600.
1. Qué sube el techo de la muestra efectiva y qué no.
:::modelo Por qué el tamaño del colegio desaparece de la probabilidad de un alumno.
Un colegio grande sale más veces en el primer sorteo. Pero tiene más aulas, y a cada una le toca menos en el segundo. Una cosa compensa a la otra.
- El colegio sale según sus alumnos.
- El aula sale una entre las que tiene.
- Si las aulas miden lo mismo, los dos efectos se cancelan.
falta | Decir que todos los colegios tienen la misma probabilidad. No la tienen: los que la tienen son los alumnos.
:::
