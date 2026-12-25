---
en: standard error of measurement, minimal detectable change
simbolos: [EEM]
alias: [error estándar de medición, menor cambio detectable, cambio mínimo detectable, cambio real de un puntaje, minimal detectable change, SEM, prueba y repetición, test-retest]
preguntas: ["Una niña subió 8 puntos. ¿Mejoró o es ruido?", "¿Cuánto tiene que cambiar un puntaje para creerle?"]
respuesta: "Un puntaje cambia aunque la persona no cambie. Con la fiabilidad se calcula cuánto, y solo se le cree a un cambio mayor que ese."
formula: |
  $$1.96\cdot\n{1}{\sqrt2}\cdot\n{2}{4}=\n{3}{11.1}$$
  1 arriba | hay dos mediciones, y las dos tienen error
  2 abajo | error de una sola medición
  3 arriba | menor cambio que se puede creer
  lee | uno punto noventa y seis por raíz de dos por cuatro da once punto uno.
figura: cambio-detectable
calculadora: cambio-detectable
confunde:
  - [error-estandar, "El error estándar es de un promedio, y baja con más personas. El error de medición es de una persona, y no baja por entrevistar a otras."]
  - [limites-acuerdo, "Es la misma cuenta, con el mismo método aplicado dos veces en vez de dos métodos."]
---
## La idea
Una niña obtiene 52 puntos en marzo y 60 en julio. Si la prueba se repitiera al día siguiente, tampoco sacaría 60: dormiría peor, le tocaría otra lectura o adivinaría menos. Antes de decir que mejoró hay que saber cuánto se mueve el puntaje solo.

**El error estándar de medición,** o EEM, es la desviación de los puntajes que sacaría una misma persona si la prueba se repitiera sin que ella cambie. Sale de la [[fiabilidad]] $r$ y de la desviación de los puntajes, $s$:
:::anota
$$\text{EEM}=\n{1}{s}\,\sqrt{\n{2}{1-r}}$$
1 abajo | cuánto varían los puntajes entre personas
2 arriba | la parte que es ruido
:::

**El menor cambio detectable** compara dos mediciones, y las dos tienen error. Sus varianzas se suman, y por eso aparece $\sqrt2$.

## Un ejemplo resuelto
La prueba tiene desviación estándar de 10 y fiabilidad de 0.84, inventadas.
:::anota
$$\text{EEM}=10\sqrt{\n{1}{0.16}}=4\qquad1.96\cdot\sqrt2\cdot4=\n{2}{11.1}$$
1 abajo | uno menos la fiabilidad
2 arriba | menor cambio detectable
:::

La niña subió 8. **Es menos de 11, así que no se puede afirmar que mejoró.** Tampoco que no mejoró: la prueba no alcanza para saberlo en una persona.

**En un grupo es distinto.** Si 100 niñas subieron 8 en promedio, el ruido de cada una se compensa con el de otras. El error por medición del cambio promedio es $\sqrt2\cdot4/\sqrt{100}=0.57$. Ese cambio sí se ve.

## Problemas
### Error de una medición
Una escala tiene desviación estándar de 15 y fiabilidad de 0.91. ¿Cuánto vale el error estándar de medición?
:::respuesta 4.5
Correcto.
:::
:::si 1.35
Multiplicaste por 0.09. Falta la raíz.
:::
:::si 14.3
Usaste la raíz de la fiabilidad. El ruido es lo que le falta para 1.
:::
:::pista
$15\sqrt{1-0.91}$.
:::
:::solución
$15\cdot0.3=4.5$.
:::
### Menor cambio que se puede creer
El error estándar de medición de una prueba es 3 puntos. ¿Cuál es el menor cambio detectable en una persona, con 95 % de confianza?
:::respuesta 8.3 puntos 0.1
Correcto.
:::
:::si 5.88
Falta $\sqrt2$: se restan dos puntajes y los dos tienen error.
:::
:::si 11.76
Multiplicaste por 2. Los errores se suman como varianzas, así que es la raíz de 2.
:::
:::pista
$1.96\cdot\sqrt2\cdot3$.
:::
:::solución
$1.96\cdot1.414\cdot3=8.3$.
:::
### Estudiantes que mejoraron
Un programa dice que "el 30 % de los estudiantes mejoró", contando a quienes subieron 1 punto o más. El menor cambio detectable es 11. ¿Qué se objeta?
:::opciones
- Con puro ruido, cerca de la mitad subiría 1 punto o más :: Correcto. Ese 30 % puede no tener a nadie que haya mejorado de verdad.
- Que 30 % es muy poco para un programa :: No se sabe si es mucho o poco: ese porcentaje mide sobre todo ruido.
- Nada, subir es mejorar :: Un puntaje sube y baja aunque la persona no cambie.
:::
:::pista
¿Cuántos subirían si nadie hubiera aprendido nada?
:::
:::solución
Sin ningún cambio real, algo menos de la mitad subiría al menos 1 punto. Se informa el cambio promedio, con un grupo de comparación, y no cuántos "mejoraron".
:::

## Cuándo no vale
- **Con el alfa de una sola aplicación** el error sale chico. No incluye lo que cambia de un día a otro. Para esto sirve la fiabilidad de repetir la prueba.
- **No es el mismo error en todos los puntajes.** En los extremos suele ser mayor: [[respuesta-item]].
- **Detectable no es importante.** Un cambio de 12 puntos puede ser real y no cambiarle nada a nadie.
- **Si la persona aprende la prueba,** el segundo puntaje sube por eso.

## En R
```r
eem <- function(s, r) s * sqrt(1 - r)
eem(10, 0.84)                                        # 4
1.96 * sqrt(2) * eem(10, 0.84)                       # 11.1
1 - pnorm(1 / (sqrt(2) * 4))                         # 0.43: sube 1 o más sin haber cambiado
```

## Para el informe
"En una persona, un cambio menor de 11 puntos no se distingue del error de la prueba. Por eso se informa el cambio promedio del grupo y no cuántos estudiantes mejoraron."

## Dónde leerlo
<a href="https://us.humankinetics.com/blogs/excerpt/standard-error-of-measurement" target="_blank" rel="noreferrer">Un extracto de un libro de estadística del deporte</a> hace la misma cuenta con una prueba de bicicleta: 91 vatios es el menor cambio que se puede creer. En inglés.
