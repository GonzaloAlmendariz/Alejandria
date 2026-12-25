---
en: switchback experiment, time-based randomization
alias: [sorteo por turnos, experimento por turnos, sorteo de días, sortear semanas, una sola sede, switchback, time randomization, arrastre]
preguntas: ["¿Cómo hago un experimento si solo tengo una sede?", "¿Se pueden sortear los días en vez de las personas?"]
respuesta: "Se sortea en qué días o turnos funciona cada versión. Sirve cuando todos comparten el mismo servicio y no se puede separar a la gente."
figura: por-turnos
confunde:
  - [diseno-cruzado, "Allí hay muchos participantes y cada uno cambia una vez. Aquí hay un solo lugar que cambia muchas veces."]
  - [series-interrumpidas, "**\"Es lo mismo que comparar antes y después del cambio.\"** Es falso. Antes y después hay un solo cambio, y cualquier otra cosa que pasó en esa fecha se confunde con él. Aquí hay muchos cambios sorteados."]
---
## La idea
Una oficina quiere probar una fila única en lugar de una por ventanilla. No puede sortear personas: todas están en la misma sala. Tampoco tiene otra oficina parecida.

Puede sortear **días**. Unos funcionan con fila única y otros con la forma de siempre, y se compara la espera. En inglés se llama *switchback*.

**Tres decisiones:**

1. **Qué tan largo es cada bloque.** Lo que pasa un día puede afectar al siguiente: trámites que quedaron, gente que vuelve. Eso es el **arrastre**. Se cambia de versión más o menos cada tanto como dura.
1. **Qué días no se cuentan.** Los del inicio de cada bloque, mientras dura el arrastre.
1. **Cómo se sortea.** Los lunes no son como los viernes. Conviene sortear dentro de cada semana, o usar semanas completas.

**La muestra son los bloques.** Aunque pasen 4000 personas, si hubo 20 bloques, hay 20 datos. La gente de un mismo día comparte la fila, el personal y el clima.

## Un ejemplo resuelto
Cuarenta días en 20 bloques de dos días. Se sortean 10 con fila única. El primer día de cada bloque no se cuenta. Los promedios por bloque varían 6 minutos, y la espera media baja de 31 a 24.
:::anota
$$\text{error}=\n{1}{6}\cdot\sqrt{\n{2}{\frac1{10}+\frac1{10}}}=2.7\text{ minutos}$$
1 arriba | lo que varía un bloque de otro
2 abajo | bloques en cada versión, no personas
:::
La baja es de 7 minutos, con un intervalo de 1.4 a 12.6. Con 18 grados de libertad se multiplica por 2.10 y no por 1.96.

Si se tratara a las personas como datos separados, el error saldría cerca de cero. Es el mismo problema de la [[icc|correlación dentro del grupo]].

## Problemas
### Bloques por versión
Hay 60 días, en bloques de 3 días, y la mitad de los bloques se sortea para cada versión. ¿Cuántos bloques tiene cada una?
:::respuesta 10 bloques
Correcto. Con eso se calcula el error.
:::
:::si 30
Son los días de cada versión. Los de un mismo bloque no cuentan por separado.
:::
:::si 20
Es el total de bloques, de las dos versiones.
:::
:::pista
Primero, cuántos bloques hay en 60 días.
:::
:::solución
$60/3=20$ bloques, 10 para cada versión.
:::
### Mañana y tarde
La jefa propone usar la fila nueva todas las mañanas y la de siempre todas las tardes. ¿Qué problema tiene?
:::opciones
- La mañana y la tarde se diferencian en más cosas que la fila :: Correcto. Si hay más gente por la mañana, la fila nueva parecerá peor. Hay que sortear.
- Son muy pocos datos :: Son muchos medios días. El problema es que la versión y la hora van siempre juntas.
- Ninguno, porque cada versión tiene los mismos días :: Tienen los mismos días, pero no las mismas horas.
:::
:::pista
¿Qué más cambia cuando cambia la fila?
:::
:::solución
La primera. Se puede sortear, cada día, cuál versión va por la mañana.
:::
### Arrastre que no se conoce
No sabes si lo que ocurre en un turno afecta a los dos o a los tres siguientes. ¿Qué supones al planear?
:::opciones
- Tres :: Correcto. Si te pasas, pierdes algo de precisión. Si te quedas corto, el efecto sale sesgado.
- Dos, para tener más cambios :: Si en realidad son tres, parte de lo que mides viene de la otra versión.
- Ninguno, y se corrige después :: Sin haberlo previsto, puede no quedar ningún turno limpio.
:::
:::pista
¿Qué error cuesta más: perder precisión o medir otra cosa?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El efecto tarda.** Si el personal necesita un mes para acostumbrarse, bloques de dos días miden la confusión de cada cambio.
- **La gente elige el día.** Si se corre la voz de que los martes hay menos espera, vendrán otros.
- **Pocos bloques.** Con seis u ocho, el azar puede dejar juntos los peores días. Se sortea por pares de semanas parecidas.
- **Cambiar cuesta.** Si el personal se equivoca de versión, los bloques se mezclan. Se anota qué se usó de verdad.

## Para el informe
:::anota
"Durante 40 días se sorteó, {1:en bloques de dos días}, la forma de atender. {2:Se excluyó el primer día de cada bloque}. La espera bajó 7 minutos (intervalo de 1.4 a 12.6), {3:calculado con 20 bloques}."
1 arriba | qué se sorteó
2 abajo | cómo se evitó el arrastre
3 abajo | la muestra verdadera
:::

## Dónde leerlo
- Bojinov, Simchi-Levi y Zhao, <a href="https://arxiv.org/abs/2009.00148v4" target="_blank" rel="noreferrer">Design and Analysis of Switchback Experiments</a>, en inglés y técnico. Demuestra cada cuánto conviene cambiar y por qué es mejor suponer un arrastre algo más largo. Se leyó casi completo.
