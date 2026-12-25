---
en: panel attrition, attrition weights
simbolos: [w, "w₀", p]
alias: [pérdidas en un panel, encuesta de panel, seguimiento de hogares, peso por pérdida, probabilidad inversa, reencuesta, atrición de panel, panel attrition]
preguntas: ["¿Qué hago si en la segunda visita no encuentro a todos?", "¿Cómo corrijo las pérdidas de un panel?", "¿A quién sigo si se muda?"]
respuesta: "Son las personas de la primera ronda que no se volvieron a encontrar. Se da más peso a quienes siguieron y se les parecían, lo que corrige solo una parte."
formula: |
  $$\n{1}{w}=\frac{\n{2}{w_0}}{\n{3}{p}}$$
  1 abajo | peso en la segunda ronda
  2 arriba | peso que tenía al inicio
  3 abajo | de los que eran como ella, qué parte siguió
  lee | el peso del inicio entre la probabilidad de seguir en el estudio.
figura: perdidas-panel
confunde:
  - [perdidos, "**\"Volví a encontrar al 80 %, así que está bien.\"** Es falso si el 20 % que falta es distinto. Aquí se describe a una población en el tiempo y se corrige con pesos. En la otra ficha hay un sorteo de tratamiento, y lo que importa es cuántos se fueron de cada lado."]
---
## La idea
Un **panel** vuelve a preguntar a las mismas personas. Es la única manera de saber quién salió de la pobreza y quién entró. A cambio, en cada ronda se pierde gente.

**Se pierde sobre todo a quien se muda.** Una revisión de paneles en países en desarrollo encontró que esa es la causa principal, más que el rechazo. Y quien se muda suele tener cambios más grandes: en Tanzania, el consumo de los que se mudaron creció mucho más que el de los que se quedaron. Mirar solo a los segundos daba otra historia.

**Primero, encontrarlos.**

- En la primera ronda se piden varios contactos: un familiar, un vecino, dos teléfonos.
- Se decide antes a quién se sigue y hasta dónde. **Se sigue a la persona, no a la casa.**
- Si no alcanza para todos los que se mudaron, se sortea una parte y se la busca a fondo.

**Después, los pesos.** Con lo que se sabe de la primera ronda se calcula qué parte siguió en cada grupo, y se divide entre ella.

## Un ejemplo resuelto
Son datos inventados. El panel empezó con 1000 personas, todas con peso 1.

| | Al inicio | Siguieron | Trabajan, de los que siguieron |
|:--|--:|--:|--:|
| Jóvenes | 400 | 200 (50 %) | 40 % |
| Mayores de 30 | 600 | 540 (90 %) | 70 % |

:::anota
$$\frac{\n{1}{80+378}}{740}=61.9\,\%\qquad\frac{\n{2}{2}\cdot80+\n{3}{\tfrac{10}9}\cdot378}{1000}=58\,\%$$
1 arriba | sin corregir, los que trabajan
2 abajo | $1/0.50$, cada joven vale por dos
3 abajo | $1/0.90$
:::
**Sin corregir, el empleo sale casi cuatro puntos más alto,** porque se fueron más jóvenes.

**La búsqueda a fondo rinde.** Si contesta el 60 %, se sortea una cuarta parte de los que faltan y se logra el 70 % de ellos, la respuesta con pesos llega a $0.60+0.40\cdot0.70=88\,\%$. Cada uno de los encontrados vale por cuatro.

## Problemas
### Peso en la segunda ronda
Una mujer rural tenía peso 80. De las 300 mujeres rurales del inicio siguieron 240. ¿Qué peso tiene ahora?
:::respuesta 100
Correcto.
:::
:::si 64
Multiplicaste por la parte que siguió. Ahora hay menos mujeres para representar a las mismas.
:::
:::si 80
Ese es el peso del inicio. Las 60 que faltan se quedarían sin nadie que las represente.
:::
:::pista
Siguió $240/300=0.8$.
:::
:::solución
$$\frac{80}{0.8}=100$$
:::
### Pérdida por un cambio reciente
Entre las dos rondas cerró una fábrica. Muchos despedidos se fueron de la ciudad y no se los encontró. Corriges con sexo, edad y educación de la primera ronda. ¿Qué pasa con el desempleo?
:::opciones
- Sigue saliendo más bajo que el real :: Correcto. Los pesos usan lo que se sabía antes. El despido vino después, y quienes se quedaron no lo cuentan.
- Queda corregido, para eso son los pesos :: Corrigen lo que depende de sexo, edad y educación. Dentro de cada grupo se fueron más los despedidos.
- Sale más alto que el real :: Se fueron desempleados. Eso lo baja.
:::
:::pista
¿La primera ronda sabía quién iba a perder el trabajo?
:::
:::solución
La primera. Ayuda buscar a fondo a una parte de los que se fueron, y mostrar entre qué valores podría estar la cifra.
:::

## Cuándo no vale
- **Con muchas características, los grupos quedan vacíos.** Se estima $p$ con una [[si-no|regresión logística]], y se limitan los pesos muy grandes. Ve [[recorte|recorte de pesos]].
- **Los pesos agrandan el margen.** Se mira el [[deff|efecto de diseño]].
- **Un panel envejece.** No entran los que llegaron después. Para describir a la población de hoy se agrega una muestra nueva. Ve [[rondas|encuestas repetidas]].
- **Contestar varias veces cambia a la gente.** Aprende las preguntas, o empieza a fijarse en el tema.

## En R
```r
inicio <- c(400, 600); siguen <- c(200, 540); trabajan <- c(80, 378)
p <- siguen / inicio; w <- 1 / p
c(sin = sum(trabajan) / sum(siguen), con = sum(w * trabajan) / sum(w * siguen))   # 0.619 0.58
80 / (240 / 300)                                                                  # 100
# Con datos por persona: p <- fitted(glm(siguio ~ edad + sexo + zona, binomial, base))
```

## Para el informe
:::anota
"De las 1000 personas de 2025, {1:740 contestaron en 2026 (74 %)}. Se perdió a la mitad de los jóvenes. {2:Los pesos corrigen por edad}, y no por cambios ocurridos entre las dos rondas."
1 arriba | cuántas y qué parte
2 abajo | qué corrige y qué no
:::

## Dónde leerlo
- <a href="https://documents1.worldbank.org/curated/en/853721587048085287/pdf/Tracking-in-Longitudinal-Household-Surveys.pdf" target="_blank" rel="noreferrer">Banco Mundial, seguimiento en paneles de hogares</a>, abierto y en inglés. Las reglas para buscar a quien se mudó.
- <a href="https://blogs.worldbank.org/en/impactevaluations/if-your-follow-survey-has-attrition-what-should-you-do-your-descriptive-analysis" target="_blank" rel="noreferrer">David McKenzie, Development Impact</a>, en inglés. Por qué los pesos no bastan y cómo rinde buscar a unos pocos.
- <a href="https://poverty-action.org/sites/default/files/2022-11/IPA-Evidence-Brief-Panel-Attrition-May-2021.pdf" target="_blank" rel="noreferrer">IPA (2021)</a>, abierto y en inglés. Pérdidas por ronda en paneles telefónicos de Senegal y Tanzania.
- @lohr(8.4) explica los pesos por falta de respuesta.
