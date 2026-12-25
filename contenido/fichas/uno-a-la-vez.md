---
en: one factor at a time
simbolos: []
alias: [una cosa a la vez, un factor a la vez, OFAT, one factor at a time, cambiar de a uno, probar los cambios por separado]
preguntas: ["¿No es más ordenado probar un cambio a la vez?", "Probé cada cambio por separado y ninguno sirvió. ¿Descarto los dos?"]
respuesta: "Cambiar de a uno parece más limpio, pero pide más datos y no ve cuando dos cambios funcionan solo juntos. Por eso se cruzan."
figura: uno-a-la-vez
confunde:
  - [dos-niveles, "Es la alternativa: todos los cambios cruzados en un mismo experimento."]
  - [interaccion, "**\"Si ninguno sirve solo, juntos tampoco.\"** Es falso cuando hay interacción."]
---
## La idea
El método habitual es: se parte de lo actual, se prueba un cambio, se deja el mejor y se prueba el siguiente. Tiene dos problemas.

**No ve lo que ocurre juntos.** Una fábrica de rodamientos probó dos cambios, un tratamiento con calor y una forma distinta del anillo. Esta es la duración que obtuvo:

| | Anillo de siempre | Anillo nuevo |
|:--|--:|--:|
| Sin calor | 18 | 23 |
| Con calor | 21 | **106** |

Cada cambio solo aporta casi nada. Los dos juntos multiplican la duración por más de cinco. Lo encontraron porque alguien agregó esos dos cambios a una prueba que ya se iba a hacer, sin sumar piezas.

**Gasta más.** Al comparar de a uno, cada dato sirve para una sola comparación, salvo los de la versión actual. Al cruzar, cada dato sirve para todas.

| Cambios que se prueban | De a uno | Cruzados |
|--:|--:|--:|
| 1 | $N$ | $N$ |
| 2 | $1.5N$ | $N$ |
| 3 | $2N$ | $N$ |
| $k$ | $(k+1)N/2$ | $N$ |

Son las personas para medir cada efecto con el mismo margen.

## Un ejemplo resuelto
En la fábrica, alguien que prueba de a uno haría esto:
:::anota
$$18+\n{1}{3}+\n{2}{5}=26\qquad\text{y sale}\quad\n{3}{106}$$
1 arriba | lo que aporta el calor
2 abajo | lo que aporta el anillo
3 arriba | lo que da probarlos juntos
:::

La suma de los dos efectos predice 26. **La diferencia con 106 es la interacción,** y solo se ve en la casilla que el método de a uno nunca visita, o visita al final por casualidad.

Si prueba primero el calor, lo deja porque 21 es mejor que 18 y después prueba el anillo, llega a 106. Si descarta el calor porque 3 le parece poco, se queda en 23.

## Problemas
### Personas de a uno
Medir un cambio con el margen buscado pide 1000 personas. ¿Cuántas hacen falta para medir cuatro cambios, cada uno contra la misma versión actual?
:::respuesta 2500 0
Correcto. Cinco grupos de 500.
:::
:::si 4000
Eso es repetir también la versión actual en cada experimento. Un solo grupo sirve para los cuatro.
:::
:::si 1000
Eso alcanza si los cuatro cambios se cruzan.
:::
:::pista
Cada grupo tiene 500: uno por cambio, más el actual.
:::
:::solución
$(4+1)\cdot1000/2=2500$. Cruzados, 1000.
:::
### Lo que predice la suma
Sin cambios se inscribe el 12 %. Con un correo, 15 %. Con una llamada, 17 %. Con los dos, 31 %. ¿Cuántos puntos más de lo que predice la suma de los efectos?
:::respuesta 11 0 puntos
Correcto.
:::
:::si 20
Eso son los dos cambios menos la tasa inicial. La suma de los efectos es 20 %.
:::
:::si 19
Eso aportan los dos juntos en total. Falta quitar lo que aporta cada uno solo.
:::
:::pista
La suma predice $12+3+5$.
:::
:::solución
Predice 20 % y salió 31 %: 11 puntos de interacción.
:::
### Cuándo cambiar de a uno
¿En cuál de estos casos es razonable probar un cambio a la vez?
:::opciones
- Cada versión distinta exige un permiso y meses de preparación :: Correcto. Si lo caro es la versión y no la gente, menos versiones puede salir a cuenta.
- Se quieren probar tres textos de un correo electrónico :: Hacer ocho correos cuesta casi lo mismo que hacer cuatro.
- Se sospecha que dos cambios se refuerzan :: Es justo lo que de a uno no se ve.
:::
:::pista
¿Qué es lo caro, la gente o preparar cada versión?
:::
:::solución
De a uno se preparan $k+1$ versiones; cruzadas, $2^k$. Entre los dos está probar una [[fraccion]] de las combinaciones.
:::

## Cuándo no vale
- **Para buscar una falla** en un equipo o en un código, cambiar de a uno es lo correcto. Ahí casi no hay azar.
- **Si preparar cada versión es muy caro,** probar de a uno usa menos versiones.
- **Si dos cambios juntos son imposibles o peligrosos,** esa casilla no se prueba.
- **Una interacción tan grande como la de los rodamientos es rara.** Lo normal es que los efectos se sumen más o menos.

## En R
```r
y <- matrix(c(18, 21, 23, 106), 2)      # filas: calor; columnas: anillo
y[2,1] + y[1,2] - y[1,1]                # 26, lo que predice la suma
y[2,2] - 26                             # 80, lo que falta
```

## Para el informe
"Los dos cambios se probaron cruzados, no por separado, para ver si se refuerzan. Cada uno solo tuvo un efecto pequeño."

## Dónde leerlo
La <a href="https://en.wikipedia.org/wiki/Factorial_experiment" target="_blank" rel="noreferrer">Wikipedia</a> trae los datos de los rodamientos, de Christer Hellstrand. La comparación de cuánta gente pide cada camino está en <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2796056" target="_blank" rel="noreferrer">Collins, Dziak y Li, 2009</a>. En inglés.
