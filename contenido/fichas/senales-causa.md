---
en: Bradford Hill viewpoints
simbolos: []
alias: [criterios de Bradford Hill, Bradford Hill, criterios de causalidad, asociación o causa, juicio causal, causal inference, dosis y respuesta, dose-response]
preguntas: ["No se puede hacer un experimento. ¿Cómo juzgo si es causa?", "Todos los estudios dicen lo mismo. ¿Ya es causa?"]
respuesta: "Son nueve preguntas para juzgar si una relación observada es causa. Ninguna la prueba sola, y solo una es indispensable: que la causa venga antes."
confunde:
  - [no-medido, "Allí se calcula cuán fuerte tendría que ser un factor oculto. Aquí se reúnen indicios de distinto tipo."]
  - [causas, "Allí se dibuja qué causa qué antes de analizar. Estas preguntas se hacen al leer los resultados."]
---
## La idea
Nadie sorteó quién fuma. Aun así se concluyó que fumar causa cáncer. En 1965, el estadístico Austin Bradford Hill ordenó en nueve puntos lo que conviene mirar en esos casos.

| Punto | Pregunta | Lo que advierte |
|:--|:--|:--|
| Fuerza | ¿Es grande la diferencia? | Una causa real puede ser débil |
| Repetición | ¿Lo hallaron otros, en otros lugares? | Repetir el mismo error no suma |
| Especificidad | ¿Va con un solo resultado? | Una causa puede tener muchos |
| **Orden** | **¿La causa vino antes?** | **Sin esto no hay causa** |
| Dosis | ¿Con más exposición hay más efecto? | A veces hay un tope |
| Mecanismo | ¿Se entiende cómo ocurriría? | Depende de lo que se sabe hoy |
| Coherencia | ¿Encaja con lo demás que se conoce? | Que falte una prueba no la niega |
| Experimento | ¿Baja al quitar la exposición? | Es de lo más fuerte, si se tiene |
| Analogía | ¿Pasa con algo parecido? | Ayuda poco |

**No es una lista para sumar puntos.** Hill dijo que ninguno prueba ni descarta por sí solo. La pregunta que guía es si otra explicación encaja igual de bien con los hechos.

**Sobre la prueba de significancia** fue claro: mide el azar y nada más. No dice si hay una causa.

## Un ejemplo resuelto
**La fuerza se puede calcular.** Si toda la relación viniera de un factor oculto, ese factor tendría que ser más común entre los expuestos, al menos tantas veces como el riesgo relativo.

Los trabajadores de un taller tienen 3 veces más tos crónica que el resto. ¿Podría ser que fuman más? En el resto fuma el 20 %.
:::anota
$$\n{1}{3}\times\n{2}{20\,\%}=60\,\%$$
1 arriba | la razón que se quiere explicar
2 abajo | fuman en el resto
:::
Tendría que fumar por lo menos el 60 % del taller. Si fuma el 35 %, el tabaco no puede explicar todo.

**Los demás puntos, con datos inventados:**
- **Orden:** la tos empezó después de entrar a trabajar en 41 de 48 casos.
- **Dosis:** la tiene el 8 % de la oficina, el 15 % del almacén y el 24 % de la zona de corte.
- **Experimento:** en el turno donde se instaló ventilación, bajó.

Ninguno basta. Juntos dejan poco espacio a otra explicación.

## Problemas
### Factor oculto que haría falta
Una exposición se relaciona con un riesgo 2.5 veces mayor. Un factor oculto está en el 30 % de los no expuestos. ¿En qué porcentaje de los expuestos tendría que estar, como mínimo, para explicar todo?
:::respuesta 75 0.1 %
Correcto.
:::
:::si 12
Se dividió. El factor debe ser más común entre los expuestos.
:::
:::pista
Tantas veces como el riesgo relativo.
:::
:::solución
$2.5\cdot30=75$ %. Y eso si el factor fuera tan fuerte que sin él nadie enfermara. Con un factor más débil haría falta todavía más.
:::
### Aumento con la dosis
El riesgo es 4 por mil sin exposición, 6 con exposición baja y 9 con exposición alta. ¿Cuántas veces es el riesgo de la más alta comparado con el de quienes no se expusieron?
:::respuesta 2.25 0.01 veces
Correcto. Cada nivel multiplica por 1.5.
:::
:::si 1.5
Eso compara un nivel con el siguiente.
:::
:::si 5
Esa es la diferencia, en casos por mil.
:::
:::pista
$9/4$.
:::
:::solución
$9/4=2.25$. Que suba en cada nivel es más convincente que una sola diferencia, salvo que el factor oculto también suba con la dosis.
:::
### Comedores y anemia
Los distritos con más comedores populares tienen más anemia. ¿Qué punto se revisa primero?
:::opciones
- El orden: si los comedores se abrieron donde ya había anemia :: Correcto. Si el problema vino antes, la relación va al revés.
- La fuerza: si la relación es grande :: Puede ser muy grande y seguir siendo al revés.
- La significancia: si el valor p es menor que 0.05 :: Solo dice que no parece azar, y eso no está en duda.
:::
:::pista
¿Qué apareció antes en cada distrito?
:::
:::solución
Los comedores se ponen donde hacen falta. Es el caso típico en que el resultado atrae al programa.
:::

## Cuándo no vale
- **Si se puede sortear,** el sorteo contesta mejor que las nueve preguntas: [[sorteo]].
- **Cumplir varios no obliga a concluir causa.** Un factor oculto puede ser fuerte, repetirse en todos los estudios y subir con la dosis.
- **Fallar en varios tampoco la descarta,** salvo el orden.
- **No reemplaza el diseño.** Primero se pregunta quién se expuso y por qué.

## En R
```r
rr <- 3; en_el_resto <- .20
rr * en_el_resto                              # 0.60, lo mínimo en el taller
sesgo <- function(p1, p0, k) (1 + p1 * (k - 1)) / (1 + p0 * (k - 1))
sesgo(.35, .20, c(2, 5, 10, 1000))            # nunca pasa de 1.75
```

## Para el informe
"La relación es grande, aparece en tres estudios y aumenta con los años de exposición, y la exposición fue anterior. No hubo sorteo. La explicación más probable es causal y no se puede dar por probada."

## Dónde leerlo
El <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4291332" target="_blank" rel="noreferrer">discurso de Hill</a> es corto, claro y sin fórmulas. Conviene leerlo entero. En inglés.
