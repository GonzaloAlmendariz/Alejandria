---
en: stocks and flows
simbolos: ["H", "e", "s"]
alias: [stock y flujo, acumulación, expedientes pendientes, cola de casos, atraso acumulado, backlog, bañera]
preguntas: ["Entran menos casos que antes. ¿Por qué hay más pendientes?", "¿Cuántos expedientes hay que resolver al mes para ponerse al día?"]
respuesta: "Lo pendiente sube mientras entre más de lo que sale, aunque las entradas estén bajando. Para que baje, tiene que salir más de lo que entra."
formula: |
  $$\text{queda}=\n{1}{H}+\n{2}{e}-\n{3}{s}$$
  1 arriba | lo que había
  2 abajo | lo que entra en el mes
  3 arriba | lo que sale en el mes
  lee | lo que queda es lo que había, más lo que entró, menos lo que salió.
figura: entradas-salidas
confunde:
  - [estado-estable, "**\"Cada mes entran menos, así que la pila ya está bajando.\"** Es falso. Baja cuando entran menos de los que salen. Hasta entonces crece, cada vez más despacio."]
---
## La idea
Una oficina recibe expedientes y resuelve otros. Hay dos cosas distintas que se confunden seguido:

- **Lo que se mueve:** cuántos entran y cuántos salen cada mes.
- **Lo que se junta:** cuántos hay sobre la mesa.

Es una tina con el caño abierto y el desagüe abierto. **Cerrar un poco el caño no baja el agua.** Solo hace que suba más despacio.

Cuesta más de lo que parece. En un experimento se mostró un gráfico con la gente que entraba y salía de una tienda, minuto a minuto. 94 % supo decir cuándo entró más gente. Solo **42 % supo cuándo había más gente dentro.**

Aparece en listas de espera, deudas, presos sin sentencia, anemia, inventarios y reclamos.

## Un ejemplo resuelto
Hay 400 expedientes pendientes y se resuelven 90 al mes. Entran cada vez menos:

| Mes | Entran | Salen | Quedan |
|---|--:|--:|--:|
| 1 | 120 | 90 | 430 |
| 2 | 110 | 90 | 450 |
| 3 | 100 | 90 | 460 |

:::anota
$$\n{1}{450}+\n{2}{100}-90=\n{3}{460}$$
1 arriba | quedaban del segundo mes
2 abajo | el mes con menos entradas
3 arriba | y es el mes con más pendientes
:::
**El informe puede decir "las entradas bajaron 17 %" y "los pendientes subieron 15 %", y las dos frases son ciertas.** El atraso no se arregla solo con recibir menos: hay que llegar a que salgan más de los que entran.

## Problemas
### Camas de un hospital
Hay 60 pacientes internados. Cada día ingresan 18 y salen 15. ¿Cuántos habrá después de 4 días?
:::respuesta 72
Correcto.
:::
:::si 63
Es lo que habrá después de un día.
:::
:::si 132
Sumaste los ingresos y olvidaste las altas.
:::
:::pista
¿Cuánto cambia en un día?
:::
:::solución
Cada día se suman $18-15=3$. En cuatro días, $60+3\cdot4=72$.
:::
### Ponerse al día
Hay 460 pendientes y entran 100 al mes. Se quiere llegar a 100 pendientes en 12 meses. ¿Cuántos hay que resolver cada mes?
:::respuesta 130
Correcto.
:::
:::si 30
Es lo que debe bajar la pila cada mes. Además hay que resolver lo que entra.
:::
:::pista
La pila debe bajar 360 en un año. ¿Y los que siguen llegando?
:::
:::solución
La pila baja $360/12=30$ al mes. Más los 100 que entran, son 130.
:::
### Mes con más pendientes
Las denuncias nuevas llegaron a su máximo en marzo. Hasta fines de mayo entraron más de las que se resolvieron. Desde junio se resuelven más. ¿Cuándo hubo más denuncias pendientes?
:::opciones
- Al terminar mayo :: Correcto. Es el último momento en que entraron más de las que salieron.
- En marzo :: En marzo entraron más que nunca, y la pila siguió creciendo dos meses más.
- No se puede saber :: Se sabe cuándo, aunque no se sepa cuántas.
:::
:::pista
¿Hasta cuándo sube la pila?
:::
:::solución
La primera. La pila crece mientras la entrada le gane a la salida, y eso duró hasta fines de mayo.
:::

## Cuándo no vale
- **Si las salidas dependen de la pila.** Con más pacientes hay más altas, y la pila se acomoda en un nivel: ve [[estado-estable|nivel al que llegan entradas y salidas]].
- **Si se borran casos.** Un archivo masivo baja la pila sin resolver nada. Hay que contarlo aparte.
- **Si los conteos no cuadran.** Cuando lo que había más lo que entró menos lo que salió no da lo que hay, falta registrar algo.

## Para el informe
:::anota
"Entran {1:20 expedientes menos al mes que al inicio}. Los pendientes {2:igual subieron, de 400 a 460}, porque se resuelven {3:90 y entran 100}."
1 arriba | lo que se mueve
2 abajo | lo que se junta
3 arriba | la razón, en una línea
:::

## Dónde leerlo
- Cronin y Gonzalez, <a href="https://www.cmu.edu/dietrich/sds/ddmlab/papers/CroninGonzalezSDRINPRESS.pdf" target="_blank" rel="noreferrer">estudio sobre acumulaciones y flujos</a>, Universidad Carnegie Mellon, en inglés. Repite la prueba de la tienda y cita los porcentajes de Sterman (2002).
