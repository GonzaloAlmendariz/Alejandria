---
en: intention to treat and local average treatment effect
simbolos: [ITT, LATE, CACE]
alias: [intención de tratar, efecto local promedio, cumplidores, cumplimiento, no todos participan, take-up, compliers, intention to treat, local average treatment effect, compliance]
preguntas: ["Muchos de los que ganaron el sorteo no usaron el programa, ¿qué hago?", "¿Puedo sacar del análisis a los que no participaron?"]
respuesta: "Si solo algunos aceptan, el efecto de ofrecer es el de recibir, repartido entre todos los que tuvieron la oferta."
formula: |
  $$\n{1}{\text{LATE}}=\frac{{\n{2}{\text{ITT}}}}{\n{3}{\pi_c}}$$
  1 abajo | lo que ayuda recibirlo
  2 arriba | lo que ayuda ofrecerlo
  3 abajo | la parte de la gente a la que la oferta movió
  lee | el efecto de ofrecer, dividido entre la parte de la gente que participó gracias a la oferta.
figura: ofrecido
apuesta:
  p: "En un sorteo de becas, el 40 % de los ganadores no la usa. Alguien propone sacarlos del análisis porque no recibieron nada. ¿Qué pasa?"
  o: [Se rompe el sorteo, La comparación queda más limpia, Da igual]
  x: "Entre los que perdieron también hay gente que no la habría usado, y no sabes quiénes son. Los sacas de un lado y no del otro."
confunde:
  - [sorteo, "**\"Basta comparar a quienes usaron la beca con todos los demás.\"** Es falso. Usarla lo decidió cada quien, y pueden ser distintos desde antes. Se comparan completos los dos grupos sorteados, y después se divide. En la otra ficha todos reciben lo que les tocó."]
  - [iv, "Es el mismo cálculo, cuando lo que cambia la participación no es un sorteo que hiciste tú."]
---
## Notación
:::anota
$$D_{\n{1}{A}}(\n{2}{1})=\n{3}{1}$$
1 abajo | la casa A
2 arriba | si se lo ofrecen
3 abajo | participa; un 0 sería que no
:::

Las cuatro casas reciben o no una oferta. A y B aceptan si se la ofrecen; C y D, nunca.
- $Z_i$ | **La oferta,** que se sortea. Vale 1 si a $i$ le tocó. | aquí $Z$ no es la [[inclusion|indicadora de inclusión]]
- $D_i(1),\;D_i(0)$ | **Si participa** cuando le ofrecen y cuando no. | A: 1 y 0. C: 0 y 0
- cumplidor | **Participa solo si le ofrecen:** $D(1)=1$, $D(0)=0$. | A y B
- $\pi_c$ | **La parte de cumplidores.** | $\tfrac12$
- $\text{ITT}$ | **El efecto de ofrecer,** en todos. | $1.25$
- $\text{LATE}$ | **El efecto de recibir, en los cumplidores.** | $2.5$

## Definición y supuestos
Según lo que haría con oferta y sin ella, cada persona es de uno de cuatro tipos: la **cumplidora**, la que **siempre** participa, la que **nunca** participa y la que haría **lo contrario** de lo que le toca. No se puede saber el tipo de una persona, porque solo ves una de sus dos decisiones.

Se supone que:
1. La oferta se sorteó.
1. La oferta solo actúa a través de participar. Recibirla y no usarla no cambia nada. Se llama **exclusión**.
1. Nadie hace lo contrario de lo que le toca.
1. La oferta mueve a alguien: $\pi_c>0$.

El sorteo garantiza el primero. Los datos muestran el cuarto. El segundo y el tercero se justifican con lo que sabes del programa.

## Teorema
### a. Efecto de ofrecer
:::anota
$$\n{1}{\text{ITT}}=\n{2}{\pi_c}\cdot\n{3}{\text{LATE}}$$
1 arriba | el efecto de ofrecer, en todos
2 abajo | los que aceptan
3 arriba | el efecto de recibir, en ellos
:::
### b. Proporción de cumplidores
:::anota
$$\begin{aligned}\pi_c=\,&\n{1}{E[D\mid Z=1]}\\&-\n{2}{E[D\mid Z=0]}\end{aligned}$$
1 arriba | qué parte participa con oferta
2 abajo | y qué parte sin ella
:::
### c. Efecto de recibir
:::anota
$$\begin{aligned}&\text{LATE}=\\&\;\frac{{\n{1}{E[Y\mid Z=1]-E[Y\mid Z=0]}}}{\n{2}{E[D\mid Z=1]-E[D\mid Z=0]}}\end{aligned}$$
1 arriba | cuánto cambió el resultado
2 abajo | cuánta gente se movió
:::

## Demostración
**El plan.** No se sabe quién es cumplidor, así que no se le puede medir su efecto aparte. Pero la oferta solo cambia a los cumplidores, y el efecto de ofrecer es el de ellos repartido entre todos. Se halla qué proporción son, comparando la participación de los dos grupos, y se divide.

### 1. Efecto de ofrecer por tipo
Como la oferta se sorteó, la diferencia entre los dos grupos es, en promedio, el efecto de ofrecer en todos. Sepáralo por tipos:
- **Siempre y nunca:** la oferta no cambia si participan, y por la exclusión tampoco cambia su resultado. Su efecto es 0.
- **Cumplidores:** la oferta los lleva de no participar a participar. Su efecto es el de recibir.
- **Los que hacen lo contrario:** no hay.

:::anota
$$\text{ITT}=\n{1}{\pi_c\cdot\text{LATE}}+\n{2}{(1-\pi_c)\cdot0}$$
1 arriba | a estos la oferta los cambia
2 abajo | a los demás no les hace nada
:::
**Queda probado (a).**
:::usa promedio-grupo a
El promedio de todos es la suma de los promedios por tipo, con sus pesos.
:::
:::cuenta En las cuatro casas
Los efectos de ofrecer son 3, 2, 0 y 0. Promedian $\tfrac54=1.25=\tfrac12\cdot2.5$.
:::
### 2. Conteo de cumplidores
Con oferta participan los de siempre y los cumplidores. Sin oferta, solo los de siempre. Por el sorteo, la parte de cada tipo es la misma en los dos grupos, en promedio. Al restar quedan los cumplidores. **Queda probado (b).**
:::usa sorteo ficha
Lo que no depende del sorteo está igual repartido, en promedio, en los dos grupos.
:::
:::cuenta En las cuatro casas
Con oferta participa la mitad y sin oferta, nadie: $\tfrac12-0$.
:::
### 3. División
Despeja $\text{LATE}$ de (a) y reemplaza $\pi_c$ con (b). **Queda probado (c).**
:::cuenta En las cuatro casas
$$1.25\div0.5=2.5$$
Es el promedio de 3 y 2, los efectos en A y B.
:::

## Un ejemplo resuelto
En 2013 se sortearon distritos para recibir las visitas a familias de Cuna Más. Según el informe de 2016 para el Ministerio de Economía y Finanzas, asignar el servicio mejoró la comunicación de los niños en 0.079 desviaciones estándar, y participó el 64 % de los niños asignados.

**El efecto de ofrecer** es 0.079. Responde qué se logra al llevar el servicio a un distrito, con toda la gente que no se inscribirá.

**El efecto de recibir:**
:::anota
$$\n{1}{0.079}\div\n{2}{0.64}\approx\n{3}{0.123}$$
1 arriba | lo que logra ofrecerlo
2 abajo | de cada 100 niños, participaron 64
3 arriba | lo que logra en quien participa
:::
El informe reporta 0.122. La diferencia es de redondeo y de los controles que usa.
:::nota Efecto que se reporta
Los dos. Quien decide si financiar el servicio no puede obligar a nadie a usarlo, así que necesita el primero. Quien quiere saber si las visitas sirven necesita el segundo.
:::

## Problemas
### Participación sin oferta
Ofrecer un curso subió el ingreso en 1.8 soles en promedio. Lo tomó el 70 % de los que tuvieron la oferta y el 10 % de los que no. ¿Cuál es el efecto en los cumplidores?
:::respuesta 3 soles
Correcto: 1.8/0.6.
:::
:::si 2.571
Dividiste entre 0.70. Hay que restar a los que lo toman aunque no se lo ofrezcan.
:::
:::si 1.08
Multiplicaste. El efecto de recibir es más grande que el de ofrecer.
:::
:::pista
¿A qué parte de la gente movió la oferta?
:::
:::solución
:::anota
$$\frac{\n{1}{1.8}}{\n{2}{0.70}-\n{3}{0.10}}=3$$
1 arriba | soles, por ofrecer el curso
2 abajo | lo tomaron con oferta
3 abajo | lo habrían tomado igual
:::
:::
### Comparación que respeta el sorteo
Acepta la oferta sobre todo la gente más pobre. ¿Cuál comparación respeta el sorteo?
:::opciones
- Todos los que tuvieron oferta contra todos los que no :: Correcto. Son los dos grupos que formó el sorteo, completos.
- Los que aceptaron contra los que no tuvieron oferta :: De un lado solo hay gente que aceptó, más pobre. Del otro, de todo.
- Los que participaron contra los que no participaron :: Cada quien decidió en qué grupo estar. Es sesgo de selección.
:::
:::pista
¿Qué grupos formó el sorteo?
:::
:::solución
Solo la primera. Después, si quieres el efecto de recibir, divides.
:::
### Muestra con participación parcial
Si acepta solo la mitad, el efecto de ofrecer es la mitad del de recibir. La muestra necesaria crece con el inverso del cuadrado del efecto. ¿Cuántas veces más gente necesitas que si aceptaran todos?
:::respuesta 4
Correcto. Aumentar la participación suele costar menos que cuadruplicar la muestra.
:::
:::si 2 raiz-del-tamano
El efecto baja a la mitad, pero entra al cuadrado.
:::
:::pista
Si el efecto se reduce, el error estándar tiene que reducirse igual. ¿Cuánta gente hace falta para eso?
:::
:::pista
$1/0.5^2$.
:::
:::solución
:::anota
$$\frac{1}{\n{1}{(\tfrac12)}^{\n{2}{2}}}=4$$
1 abajo | el efecto baja a la mitad
2 arriba | y la muestra crece con el cuadrado
:::
:::
### LATE sin participación de control
Supón que sin oferta nadie participa. Demuestra que el LATE es entonces el efecto promedio en quienes participaron.
:::pista
¿Qué tipos quedan? ¿Quiénes participan?
:::
:::solución
Si $D(0)=0$ para todos, no hay de los que siempre participan. Los que participan tuvieron la oferta y son cumplidores. Como la oferta se sorteó, los cumplidores con oferta son una parte al azar de todos los cumplidores, y su efecto promedio esperado es el mismo.
:::

## Cuándo no vale
- **Si la oferta cambia algo por sí sola.** Una familia recibe la visita de inscripción, no se inscribe, pero se anima a llevar al niño al centro de salud. La exclusión deja de cumplirse y la división sobrestima el efecto.
- **No vale para todos.** Es el efecto en quienes participan porque se les ofreció. De los que nunca aceptarían no dice nada.
- **Si casi nadie acepta,** divides entre un número muy chico y cualquier error se amplía: ve [[debil|instrumento débil]].

## En R
```r
con <- 23.8; sin <- 22.0        # gasto promedio con oferta y sin ella
p1  <- 0.60; p0  <- 0
ofrecer <- con - sin
c(ofrecer = ofrecer, recibir = ofrecer / (p1 - p0))   # 1.8 y 3
```

## Para el informe
:::anota
"Ofrecer el programa aumentó el gasto en {1:1.8 soles}. Participó el 60 %, lo que equivale a {2:3 soles por hogar participante}."
1 arriba | en todos los que tuvieron la oferta
2 abajo | solo en los que la usaron
:::

## Dónde leerlo
- La evaluación de impacto en la práctica, capítulo 5.
- Angrist y Pischke, <i lang="en">Mastering 'Metrics</i>, capítulo 3.
- Los datos de Cuna Más: <a href="https://www.mef.gob.pe/contenidos/presu_publ/ppr/eval_indep/informe_resultados_cuna_mas.pdf" target="_blank" rel="noreferrer">informe de resultados, 2016</a>.

## Explícalo sin mirar
1. Los cuatro tipos de persona, y por qué no se puede saber el de nadie.
1. Por qué el efecto de ofrecer es más chico que el de recibir.
1. Qué parte del argumento garantiza el sorteo y qué parte no.
1. Por qué no se saca del análisis a quienes no participaron.
