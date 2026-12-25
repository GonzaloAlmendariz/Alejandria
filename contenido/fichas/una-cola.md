---
en: one-tailed versus two-tailed test
simbolos: []
alias: [una cola, dos colas, prueba unilateral, prueba bilateral, one-tailed test, two-tailed test, one-sided, two-sided]
preguntas: ["¿Puedo usar una prueba de una cola si solo espero una mejora?", "Con dos colas da 0.07 y con una da 0.035. ¿Cuál informo?"]
respuesta: "La prueba de una cola solo mira un lado y pide menos evidencia. Vale si se decidió antes y si un resultado en contra se trataría igual que ninguno."
formula: |
  $$\n{1}{1.96}\;\longrightarrow\;\n{2}{1.64}$$
  1 abajo | límite con dos colas
  2 abajo | límite con una
  lee | el límite baja de uno punto noventa y seis a uno punto sesenta y cuatro.
figura: una-cola
confunde:
  - [np, "Ese teorema dice cuál prueba es la más potente para cada hipótesis. Aquí se decide si es legítimo mirar un solo lado."]
  - [equivalencia, "Mostrar que algo no es peor es una pregunta de un solo lado, y ahí sí corresponde."]
---
## La idea
Una prueba de **dos colas** se alarma si el resultado queda lejos de cero hacia cualquier lado. Reparte su 5 %: 2.5 arriba y 2.5 abajo. Una de **una cola** pone todo el 5 % de un lado, y por eso el límite queda más cerca.

:::anota
$$p_{\text{una}}=\frac{\n{1}{p_{\text{dos}}}}2$$
1 arriba | si el resultado va hacia el lado esperado
:::

**Lo que se gana:** 21 % menos de muestra para el mismo poder.

**Lo que se pierde:** el derecho a decir algo si sale al revés. Con una prueba de una cola a favor, un daño enorme se informa como "no hay evidencia de mejora".

Esperar una mejora no basta para usarla: casi todos los programas esperan mejorar. La pregunta es qué se haría si empeora.

## Un ejemplo resuelto
Un curso subió la nota en 4 puntos, con un error estándar de 2.2:

| Prueba | Valor p | Pasa el 5 % |
|:--|--:|:--|
| Dos colas | 0.069 | no |
| Una cola | 0.035 | sí |

:::anota
$$\frac4{2.2}=\n{1}{1.82}$$
1 abajo | entre 1.64 y 1.96
:::

**Los datos son los mismos.** Si el informe usa una cola, el lector debe poder leer en el plan que se decidió antes. Un valor p de una cola entre 0.025 y 0.05 siempre despierta la misma duda: ¿la habrían usado si con dos hubiera salido?

El intervalo de 95 % evita la discusión: de -0.3 a 8.3 puntos.

## Problemas
### Valor p de una cola
Una prueba de dos colas da $p=0.08$, con el resultado hacia el lado que se esperaba. ¿Cuánto da con una cola?
:::respuesta 0.04 0
Correcto.
:::
:::si 0.16
Es al revés: con una cola se cuenta un solo lado.
:::
:::pista
La mitad.
:::
:::solución
$0.08/2=0.04$. Si el resultado hubiera ido hacia el lado contrario, sería $1-0.04=0.96$.
:::
### Muestra con una cola
Con dos colas se necesitan 400 personas. La muestra depende de $(1.96+0.84)^2$ con dos colas y de $(1.64+0.84)^2$ con una. ¿Cuántas se necesitan con una cola?
:::respuesta 314 2 personas
Correcto.
:::
:::si 200
El valor p se divide entre dos. La muestra, no.
:::
:::pista
$400\cdot2.48^2/2.8^2$.
:::
:::solución
$400\cdot0.785=314$. Cerca de 21 % menos.
:::
### Medicamento más barato
Una posta quiere cambiar a un medicamento genérico si se muestra que no es peor que el actual. Si fuera mejor, haría lo mismo. ¿Qué prueba corresponde?
:::opciones
- De una cola, con un margen fijado antes de cuánto peor se tolera :: Correcto. Los dos lados no llevan a decisiones distintas: "igual" y "mejor" son lo mismo aquí.
- De dos colas, siempre :: Es la costumbre y es prudente. En este caso contesta una pregunta que nadie hizo.
- Ninguna: si no hay diferencia significativa, se cambia :: No ver diferencia no prueba que no sea peor.
:::
:::pista
¿Qué decisión se toma en cada lado?
:::
:::solución
Es una prueba de no inferioridad. El margen se justifica con criterio médico, y se informa el límite del intervalo de ese lado.
:::

## Cuándo no vale
- **Si se decide al ver el resultado,** el 5 % real es 10 %: se habría usado la cola del lado que saliera.
- **Si un daño importaría,** hacen falta los dos lados. En programas sociales casi siempre importa.
- **En un informe con muchas pruebas,** mezclar una y dos colas confunde a quien compara.

## En R
```r
z <- 4 / 2.2
round(c(dos = 2 * pnorm(-z), una = pnorm(-z)), 3)                       # 0.069 0.035
round((qnorm(0.95) + qnorm(0.80))^2 / (qnorm(0.975) + qnorm(0.80))^2, 2)   # 0.79
# en t.test: alternative = "greater"
```

## Para el informe
"La diferencia fue de 4 puntos (intervalo de 95 %: -0.3 a 8.3; p = 0.069, dos colas)."

## Dónde leerlo
La revista de la asociación médica noruega explica <a href="https://tidsskriftet.no/node/61049/pdf" target="_blank" rel="noreferrer">por qué casi siempre se usan dos colas</a> y cuál es la excepción. En noruego e inglés.
