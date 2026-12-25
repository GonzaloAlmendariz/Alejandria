---
en: difference between significant and not significant
simbolos: []
alias: [diferencia entre significativo y no significativo, significativo en un grupo y en otro no, difference between significant and not significant, comparar valores p, interacción no probada]
preguntas: ["Fue significativo en mujeres y no en hombres. ¿Sirve solo para mujeres?", "¿Puedo comparar dos valores p?"]
respuesta: "Un efecto significativo en un grupo y no en otro no prueba que sean distintos. Hay que restarlos y ver si la resta se distingue de cero."
formula: |
  $$\frac{\n{1}{10-6}}{\n{2}{\sqrt{4^2+4^2}}}=\n{3}{0.7}$$
  1 arriba | diferencia entre los dos efectos
  2 abajo | su error estándar
  3 arriba | muy lejos de 2
  lee | cuatro entre cinco punto siete, cero punto siete.
figura: significativo-no
confunde:
  - [emd, "Dice qué efecto puede ver un estudio. Por eso un grupo chico no llega a ser significativo."]
  - [intervalos-cruzados, "Es el mismo error, mirado en un gráfico."]
---
## La idea
Un programa sube el ingreso de las mujeres con $p=0.01$. En los hombres sale $p=0.13$. El titular se escribe solo: "sirve para mujeres, no para hombres".

**Nadie comparó a mujeres con hombres.** Se hicieron dos preguntas, "¿es distinto de cero?", una por grupo. Falta la tercera: "¿son distintos entre sí?".

La frontera de 0.05 crea un salto donde no lo hay. Un efecto de 10 puede quedar de un lado y uno de 6, del otro, con una diferencia que el azar da a cada rato.

**Pasa sobre todo con grupos de distinto tamaño.** El grupo chico tiene un error estándar grande. Con el mismo efecto, sale "no significativo" solo por ser chico.

**Y al revés.** Dos estudios pueden ser los dos significativos y muy distintos: 25 en uno y 3 en otro, con mucha más gente.

## Un ejemplo resuelto
Un programa de riego mide su efecto sobre el ingreso mensual, en soles. Son datos inventados.

| Zona | Efecto | Error estándar | Efecto entre error | ¿Significativo? |
|:--|--:|--:|--:|:--|
| Costa | 10 | 4 | 2.5 | Sí |
| Sierra | 6 | 4 | 1.5 | No |

La diferencia es de 4 soles y su error estándar:
:::anota
$$\sqrt{\n{1}{4^2}+\n{2}{4^2}}=5.7$$
1 arriba | costa
2 abajo | sierra: las varianzas se suman
:::

$4/5.7=0.7$. **No hay ningún indicio de que funcione distinto.** El intervalo de la diferencia va de $-7$ a 15 soles: podría ser mejor en la sierra.

Lo que mejor describe los datos es **un solo efecto cercano a 8** en las dos zonas. Quitar el programa de la sierra por este resultado sería un error caro.

## Problemas
### Error de la diferencia
Los efectos en dos grupos independientes tienen errores estándar de 3 y 4. ¿Cuánto es el error estándar de su diferencia?
:::respuesta 5 0.02
Correcto.
:::
:::si 7
Se suman las varianzas, no los errores estándar.
:::
:::si 1
Las varianzas se suman aunque los efectos se resten.
:::
:::pista
$\sqrt{9+16}$.
:::
:::solución
$\sqrt{25}=5$. Es mayor que cualquiera de los dos: comparar grupos es más difícil que mirar uno.
:::
### Mujeres y hombres
El efecto en mujeres es 12 con error estándar de 5. En hombres, 4 con error estándar de 5. ¿A cuántos errores estándar de cero está la diferencia?
:::respuesta 1.13 0.02
Correcto.
:::
:::si 1.6
Dividiste entre 5. La diferencia tiene un error mayor: 7.07.
:::
:::si 2.4
Ese es el de las mujeres solas.
:::
:::pista
$8/\sqrt{25+25}$.
:::
:::solución
$8/7.07=1.13$. En mujeres es significativo, 2.4, y en hombres no, 0.8. Aun así, no se puede decir que sean distintos.
:::
### Antes y después
En el grupo con programa, la mejora entre el inicio y el final es significativa. En el grupo de comparación no lo es. ¿Funcionó?
:::opciones
- Falta comparar las dos mejoras entre sí :: Correcto. Es la única cuenta que usa al grupo de comparación.
- Sí, solo mejoró el que recibió el programa :: El otro grupo también pudo mejorar, con un cambio que no llegó a la frontera.
- No, porque el otro grupo también cambió algo :: Que haya cambiado algo no dice cuánto más cambió el primero.
:::
:::pista
¿Cuál es la resta que interesa?
:::
:::solución
Se resta la mejora de un grupo menos la del otro, con su intervalo. Para eso se había puesto un grupo de comparación.
:::

## Cuándo no vale
- **Si los dos grupos comparten personas,** la fórmula del error estándar es otra: hay que contar la covarianza.
- **Que la diferencia no sea significativa no prueba que sean iguales.** Con intervalo de $-7$ a 15, no se sabe.
- **Si la diferencia entre grupos era la pregunta principal,** se calcula la muestra para ella. Hace falta unas cuatro veces más gente que para el efecto de todos.
- **Si los dos grupos vienen de estudios distintos,** la resta vale solo cuando la comparación es la misma: [[comparacion-indirecta]].

## En R
```r
z <- function(a, ea, b, eb) (a - b) / sqrt(ea^2 + eb^2)
round(c(z(10, 4, 6, 4), z(12, 5, 4, 5)), 2)          # 0.71 y 1.13
round(4 + c(-1.96, 1.96) * sqrt(32), 1)              # -7.1 y 15.1
round(2 * pnorm(-z(10, 4, 6, 4)), 2)                 # p = 0.48
```

## Para el informe
"El efecto estimado fue de 10 soles en la costa y 6 en la sierra. La diferencia entre zonas, de 4 soles, puede deberse al azar (IC 95 %: de -7 a 15). No hay razones para tratarlas distinto."

## Dónde leerlo
Una <a href="https://www.lancaster.ac.uk/stor-i-student-sites/conor-murphy/2021/02/02/the-difference-between-significant-and-not-significant-is-not-itself-statistically-significant/" target="_blank" rel="noreferrer">nota breve</a> resume el artículo de Gelman y Stern que dio nombre al problema, con tres estudios de ejemplo. En inglés.
