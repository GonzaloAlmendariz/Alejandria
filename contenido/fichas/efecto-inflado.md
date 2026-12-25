---
en: exaggeration ratio, type M error, type S error
simbolos: [D]
alias: [efecto inflado, efecto exagerado, maldición del ganador, error de tamaño, error de signo, winner's curse, type M error, type S error, exaggeration ratio]
preguntas: ["El piloto salió enorme y al ampliar no pasó nada, ¿por qué?", "¿Un resultado significativo con pocos casos exagera?", "¿Le creo a este efecto tan grande?"]
respuesta: "Ocurre cuando un estudio con poco poder da un resultado significativo. Para pasar el límite tuvo que salir más grande que el efecto real."
formula: |
  $$\text{exageración}=\frac{\n{1}{E(|\hat\tau|\;\text{si es significativo})}}{\n{2}{D}}$$
  1 arriba | el tamaño medio de lo que se publica
  2 abajo | el efecto real
  lee | la exageración es el tamaño promedio de los resultados significativos dividido entre el efecto real.
figura: efecto-inflado
confunde:
  - [poder, "**\"Tenía poco poder y aun así salió significativo, así que el efecto debe ser grande.\"** Es falso. Con poco poder, solo los resultados exagerados pasan el límite. Salir significativo no compensa haber tenido pocos casos."]
  - [sesgo-publicacion, "Allí faltan estudios enteros. Aquí pasa dentro de uno solo, sin que nadie esconda nada, porque solo se le hace caso si pasó el límite."]
---
## La idea
Un piloto con pocos casos tiene un error estándar de 5 puntos. Para que un resultado sea significativo tiene que llegar a $1.96\cdot5=9.8$ puntos.

Si el efecto real es de 5, el piloto no puede acertar y ser significativo a la vez. Cuando pasa el límite, muestra **al menos 9.8**, casi el doble de la verdad. Después el programa se amplía, se mide mejor y "el efecto desaparece". Nunca fue tan grande.

La exageración depende solo del poder:

| Efecto real, en errores estándar | Poder | Exageración | Signo contrario |
|--:|--:|--:|--:|
| 2.8 | 80 % | 1.1 veces | casi nunca |
| 2 | 52 % | 1.4 veces | casi nunca |
| 1 | 17 % | 2.5 veces | 1 de cada 100 |
| 0.5 | 8 % | 4.8 veces | 9 de cada 100 |

La última columna es otro riesgo: entre los resultados significativos, algunos apuntan **en la dirección equivocada**.

**Cómo se usa.** Se toma un efecto creíble de otra fuente, como un metaanálisis, y se divide entre el error estándar del estudio que se está leyendo. Con ese número se busca la fila. No sirve usar el efecto del propio estudio, que ya puede venir inflado.

## Un ejemplo resuelto
Un piloto de tutoría informa una mejora de 11 puntos con error estándar de 5. Es significativo, porque $11/5=2.2$. Una síntesis de programas parecidos encontró 5 puntos.

- **Efecto creíble entre error:** $5/5=1$. Es la tercera fila.
- **Poder:** 17 %. De cada seis pilotos iguales, solo uno habría salido significativo.
- **Exageración:** 2.5 veces. Con un efecto real de 5, los pilotos significativos muestran en promedio unos 12.5.

Los 11 puntos son justo lo que se esperaría si el efecto fuera de 5. Para planificar la ampliación se usa un número cercano a 5.

## Problemas
### Mínimo significativo
Un estudio tiene un error estándar de 3 puntos. ¿Cuál es el efecto más chico, en puntos, que puede salir significativo al 5 %?
:::respuesta 5.88
Correcto. Cualquier efecto real menor que ese sale exagerado o no sale.
:::
:::si 3
Un efecto igual a su error estándar queda lejos del límite.
:::
:::si 4.92
Usaste 1.64, que es para una prueba de un solo lado.
:::
:::pista
El límite es 1.96 errores estándar.
:::
:::solución
$1.96\cdot3=5.88$.
:::
### Descuento de un resultado
Un estudio informa 12 puntos con error estándar de 5. Otros estudios sugieren un efecto real de 10. ¿A cuántos errores estándar equivale el efecto creíble?
:::respuesta 2
Correcto. Según la tabla, la exageración es de 1.4 veces.
:::
:::si 2.4
Usaste el resultado del propio estudio. La cuenta va con el efecto de fuera.
:::
:::si 1.2
Dividiste un efecto entre el otro. Se divide entre el error estándar.
:::
:::pista
Efecto creíble entre error estándar.
:::
:::solución
$10/5=2$.
:::
### Dos pilotos
Un piloto con 60 personas informa un efecto de 20 puntos, significativo. Otro con 3000 informa 6, también significativo. El programa es el mismo. ¿Cuál usas para planificar?
:::opciones
- El de 3000 personas :: Correcto. Su límite para ser significativo es mucho más bajo, y tiene poco espacio para exagerar.
- El de 60, porque encontró más :: Con 60 personas, solo un resultado muy grande podía ser significativo.
- El promedio de los dos, 13 :: Un promedio simple le da al chico el mismo peso. Se pesa cada uno por su precisión.
:::
:::pista
¿Qué resultados podían pasar el límite en cada uno?
:::
:::solución
La primera. Si se juntan, se hace con pesos: ve [[metaanalisis|metaanálisis]].
:::

## Cuándo no vale
- **Si se informa todo, sea significativo o no,** el promedio de los estudios no está inflado. El problema aparece al fijarse solo en los que pasaron el límite.
- **Depende del efecto que se supone real.** Se prueban varios y se muestra cómo cambia la conclusión.
- **No corrige otros problemas.** Si además se probaron muchos resultados, la exageración es mayor: ve [[muchas|comparaciones múltiples]].

## Para el informe
:::anota
"El piloto halló una mejora de 11 puntos. {1:Por su tamaño, solo podía detectar efectos de 10 puntos o más}, y programas parecidos lograron cerca de 5. {2:Para el presupuesto se usó 5}."
1 arriba | advierte sin decir que el piloto miente
2 abajo | el número prudente
:::

## Dónde leerlo
- Andrew Gelman y John Carlin, 2014, <a href="https://sites.stat.columbia.edu/gelman/research/published/PPS551642_REV2.pdf" target="_blank" rel="noreferrer">Beyond power calculations</a>, en inglés. Propone la cuenta, trae el código y la aplica a dos estudios publicados.
