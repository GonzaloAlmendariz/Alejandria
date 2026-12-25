---
en: basic reproduction number
simbolos: ["R_t", "R_0", "v"]
alias: [número de reproducción, número básico de reproducción, reproduction number, R0, erre cero, contagios por caso, inmunidad de grupo, inmunidad de rebaño, herd immunity, herd immunity threshold, viralidad, boca a boca]
preguntas: ["¿A cuántos contagia cada enfermo?", "¿A qué parte de la población hay que vacunar para que un brote se apague?"]
respuesta: "Es a cuántas personas contagia un caso, en promedio. Si es más de 1, los casos crecen. Si es menos, el brote se apaga solo."
formula: |
  $$\text{casos en la generación }k=\n{1}{R_t}^{\,\n{2}{k}}$$
  1 arriba | contagios por cada caso
  2 abajo | pasos desde el primero
  lee | los casos esperados en la generación k son R elevado a la k, si se empieza con uno.
figura: reproduccion
apuesta:
  p: "Una enfermedad contagia a 3 personas por caso, y la vacuna protege del todo. ¿A qué parte de la población hay que vacunar para que no crezca?"
  o: ["A dos tercios", "A un tercio", "A todos"]
  x: "Si dos de cada tres contactos ya no se contagian, cada caso produce uno solo. Desde ahí deja de crecer."
confunde:
  - [crecimiento, "**\"Una R mayor crece más rápido.\"** No necesariamente. R cuenta contagios por caso, no por día. Con 3 contagios en un mes se crece menos que con 2 en una semana."]
  - [letalidad, "Una dice cuánto se contagia y la otra, cuánto mata. No van juntas."]
---
## Notación
- $R_0$ | **El número básico de reproducción:** a cuántos contagia un caso si nadie es inmune. | $3$
- $R_t$ | **El número en un momento dado,** con la inmunidad y los cuidados que ya hay. | $0.8$
- $k$ | **La generación:** el primer caso es la 0, sus contagios la 1. | $0,1,2,\ldots$
- $v$ | **La parte de la población que es inmune.** | $0.5$

### Símbolos de fichas anteriores
- $E(\cdot)$ | **La esperanza:** el promedio que se espera. |
- $X_k$ | **Los casos de la generación $k$.** Es un número que depende del azar. |

## Definición y supuestos
$R_0$ junta tres cosas: cuántos contactos tiene una persona, qué probabilidad de contagio hay en cada uno y cuántos días contagia. **No es una constante del virus.** Cambia con el lugar, la época y las costumbres.

1. **Cada caso contagia, en promedio, a la misma cantidad de personas** en todas las generaciones.
1. **Quedan muchas personas por contagiar.** Si se acaban, la cuenta deja de valer.
1. **Los inmunes están repartidos** entre los contactos de todos.

La misma cuenta describe un rumor, una promoción que se recomienda o un programa que crece porque cada participante trae a otros.

## Teorema
### a. Crece como una potencia
Si se empieza con un caso, $E(X_k)=R_t^{\,k}$.
### b. Con menos de uno, se apaga
Si $R_t<1$, un caso produce en total $1/(1-R_t)$ casos, contándose él.
### c. Inmunidad que basta
Si una parte $v$ es inmune, $R_t=R_0(1-v)$. Baja de 1 cuando
:::anota
$$v>1-\frac{1}{\n{1}{R_0}}$$
1 abajo | contagios sin inmunidad
:::

## Demostración
**El plan.** Cada generación multiplica por la misma cantidad. Sumar todas es sumar potencias, y la inmunidad solo achica el número que se multiplica.

### 1. De una generación a la siguiente
Si hay $X_k$ casos y cada uno contagia $R_t$ en promedio, se esperan $R_tX_k$ en la siguiente. Promediando sobre lo que podía valer $X_k$:
:::anota
$$E(X_{k+1})=\n{1}{R_t}\,E(X_k)$$
1 arriba | siempre el mismo factor
:::
Se empieza en 1 y se multiplica $k$ veces. **Queda probado (a).**
:::usa esperanza
El promedio de una suma es la suma de los promedios, aunque los contagios no sean iguales en cada caso.
:::
:::cuenta Con tres contagios por caso
$1,\,3,\,9,\,27$. En la cuarta generación, 81.
:::
### 2. Sumar todas las generaciones
Sea $T=1+R_t+R_t^2+\cdots$. Multiplicar por $R_t$ corre la lista un lugar, así que $T-R_tT=1$. De ahí $T=1/(1-R_t)$. Hace falta $R_t<1$ para que la suma no crezca sin fin. **Queda probado (b).**
:::cuenta Con 0.8 contagios por caso
$1/(1-0.8)=5$. Cincuenta casos que llegan de fuera terminan en 250.
:::
### 3. Contactos inmunes
De $R_0$ contagios posibles, una parte $v$ cae en personas inmunes y no ocurre. Quedan $R_0(1-v)$. Es menor que 1 si $1-v<1/R_0$, o sea, si $v>1-1/R_0$. **Queda probado (c).**
:::cuenta Con $R_0=3$
$1-1/3=66.7$ %.
:::

## Un ejemplo resuelto
Una enfermedad inventada con $R_0=3$.

**¿Cuántos vacunar?** Hace falta 66.7 % de inmunes. Si la vacuna protege al 90 % de quienes la reciben, no basta con vacunar a esa parte:
:::anota
$$\frac{\n{1}{0.667}}{\n{2}{0.90}}=74\,\%$$
1 arriba | inmunes que se necesitan
2 abajo | vacunados que quedan protegidos
:::

**Si solo se vacuna al 60 %,** quedan inmunes 54 % y $R_t=3\cdot0.46=1.38$. Sigue creciendo, más despacio: en cuatro generaciones, 3.6 casos por cada uno en vez de 81.

**La velocidad es otra cosa.** Con dos contagios por caso, si entre un contagio y el siguiente pasan 5 días, los casos se duplican cada 5 días. Si pasan 20, cada 20.

## Problemas
### Inmunidad necesaria
Una enfermedad tiene $R_0=5$. ¿Qué porcentaje de la población debe ser inmune para que deje de crecer?
:::respuesta 80 0.1 %
Correcto.
:::
:::si 20
Esa es la parte que puede quedar sin inmunidad.
:::
:::pista
$1-1/R_0$.
:::
:::solución
$1-1/5=0.8$. Cuatro de cada cinco contactos ya no se contagian y queda uno.
:::
### Total de un brote que se apaga
Llegan 12 viajeros infectados a una región donde cada caso contagia a 0.75 personas. ¿Cuántos casos habrá en total, contando a los viajeros?
:::respuesta 48 0.1 casos
Correcto.
:::
:::si 9
Esa es solo la primera generación de contagios.
:::
:::si 36
Faltan los 12 viajeros.
:::
:::pista
Cada viajero termina en $1/(1-R_t)$ casos.
:::
:::solución
$12/(1-0.75)=48$. Un brote que se apaga igual puede dejar muchos casos.
:::
### Vacuna que no protege a todos
Con $R_0=4$, una vacuna protege al 90 % de quienes la reciben. ¿A qué porcentaje de la población hay que vacunar?
:::respuesta 83.3 0.1 %
Correcto.
:::
:::si 75
Esos son los inmunes que hacen falta. No todos los vacunados quedan inmunes.
:::
:::si 67.5
Se multiplicó por 0.9. Hay que vacunar a más gente, no a menos.
:::
:::pista
Inmunes necesarios entre la protección.
:::
:::solución
$0.75/0.90=83.3$ %. Con una vacuna que protege al 70 % no alcanzaría ni vacunando a todos.
:::
### Cuál crece más en un mes
La enfermedad A contagia a 1.5 personas por caso cada 3 días. La B, a 3 personas cada 15 días. ¿Cuál tendrá más casos nuevos a los 30 días?
:::opciones
- La A :: Correcto. Pasan 10 generaciones: $1.5^{10}$ es 58. La B tiene dos: $3^2$ es 9.
- La B, porque contagia al doble :: Contagia más por caso y tarda cinco veces más en hacerlo.
- Las dos igual :: Habría que igualar los contagios y también los días.
:::
:::pista
Cuenta las generaciones que caben en 30 días.
:::
:::solución
El número de reproducción no dice nada de la velocidad. Hace falta el tiempo entre un contagio y el siguiente.
:::
### Umbral con una vacuna imperfecta
Una vacuna protege a una parte $e$ de quienes la reciben. Demuestra que hay que vacunar a más de $(1-1/R_0)/e$, y di cuándo es imposible.
:::pista
¿Qué parte de la población queda inmune si se vacuna a una parte $c$?
:::
:::solución
Si se vacuna a una parte $c$, queda inmune $v=ce$. Por (c), hace falta $ce>1-1/R_0$, es decir, $c>(1-1/R_0)/e$. Como $c$ no puede pasar de 1, es imposible cuando $e\le1-1/R_0$. Con $R_0=4$, una vacuna que protege al 75 % o menos no alcanza sola.
:::

## Cuándo no vale
- **El promedio esconde a los que contagian a muchos.** Con pocos casos, un brote puede apagarse por azar aunque el número sea mayor que 1, o estallar por una sola fiesta.
- **Si los no vacunados viven juntos,** el umbral no protege a ese grupo. Ahí la parte inmune es mucho menor.
- **La potencia vale al principio.** Después se acaban las personas por contagiar y la gente cambia de costumbres.
- **Los valores publicados varían mucho.** Para la covid-19 al comienzo se publicaron desde 1.4 hasta 6.5. La cifra sale de un modelo, no de contar contagios.
- **La vacuna no cambia $R_0$.** Cambia $R_t$, que es el que se mira para saber si un programa funciona.

## En R
```r
3^(0:4)                                  # 1, 3, 9, 27, 81
12 / (1 - 0.75)                          # 48 en total
umbral <- function(r0, e = 1) (1 - 1 / r0) / e
umbral(3); umbral(3, .9); umbral(4, .9)      # 0.667, 0.741 y 0.833
```

## Para el informe
"En junio cada caso contagió en promedio a 0.8 personas. Mientras siga por debajo de 1, los casos bajarán. El dato sale de un modelo que supone que las reglas de detección no cambiaron."

## Dónde leerlo
<a href="https://wwwnc.cdc.gov/eid/article/25/1/pdfs/17-1901.pdf" target="_blank" rel="noreferrer">Delamater y otros, 2019</a>, reúnen los errores más comunes al leer este número. La <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7785280" target="_blank" rel="noreferrer">revisión sobre la covid-19</a> compara las maneras de estimarlo. En inglés.

## Explícalo sin mirar
1. Por qué el 1 es el valor que separa crecer de apagarse.
1. De dónde sale la parte de la población que debe ser inmune.
1. Por qué este número no dice qué tan rápido crece un brote.
:::modelo De dónde sale la parte de la población que debe ser inmune.
Si un caso contagiaría a tres personas, basta con que dos de esas tres sean inmunes para que quede un solo contagio. Con un contagio por caso, los casos se mantienen, y con algo menos, bajan. Por eso la parte necesaria es uno menos uno entre los contagios por caso.
- Los contactos inmunes no se contagian.
- Se busca que cada caso produzca menos de uno.
- Con tres contagios por caso hacen falta dos tercios.
falta | Que los inmunes estén repartidos entre toda la población.
:::
