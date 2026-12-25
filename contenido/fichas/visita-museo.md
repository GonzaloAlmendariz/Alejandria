---
en: timing and tracking, sweep rate index, percentage of diligent visitors
simbolos: []
alias: [estudio de visitantes de un museo, seguimiento en un museo, tiempo de visita, evaluación de una exposición, timing and tracking, sweep rate, diligent visitors]
preguntas: ["¿La gente mira la exposición o solo pasa?", "¿Cómo evalúo una sala de un museo?"]
respuesta: "Es seguir con la vista a visitantes elegidos al azar y anotar dónde paran y cuánto. Dice qué partes de una exposición se usan y cuáles se pasan de largo."
formula: |
  $$R=\frac{\n{1}{m}}{\n{2}{t}}$$
  1 arriba | metros cuadrados de la exposición
  2 abajo | minutos que se queda la gente, en promedio
  lee | el ritmo son los metros cuadrados entre los minutos. Más bajo es más atención.
figura: visita-museo
confunde:
  - [conteo-peatones, "**\"Entraron 5000 personas: la exposición funcionó.\"** Es falso si cruzaron hacia la cafetería. En la otra ficha se cuenta quién pasa. Aquí, quién se detiene."]
---
## La idea
A la salida, todos dicen que la exposición les gustó. **Lo que hicieron adentro dice más:** cuánto se quedaron y en qué pararon.

**Cómo se hace.** Se traza una línea imaginaria en la entrada. Cuando el observador está listo, sigue a la próxima persona que la cruza. Anota en un plano dónde para, desde dos o tres segundos de atención, y mide el tiempo total. Guarda distancia para no cambiar lo que hace.

**Dos números permiten comparar salas de distinto tamaño:**
- **Ritmo:** metros cuadrados por minuto. Una sala de 280 recorrida en 10 minutos da 28.
- **Visitantes atentos:** la parte que paró en más de la mitad de las piezas.

En una base de 160 exposiciones reunida por Beverly Serrell, lo típico está cerca de 28 metros cuadrados por minuto y 26 % de atentos. **En la exposición promedio, tres de cada cuatro personas paran en la mitad de las piezas o menos.**

**Cada pieza tiene también su número:** qué parte de la gente para ahí. Una pieza que casi nadie mira puede estar mal ubicada.

## Un ejemplo resuelto
Son datos inventados. Una sala de 280 metros cuadrados tiene 20 piezas. Se sigue a 50 visitantes. Se quedan 14 minutos en promedio, y 18 paran en más de diez piezas:

:::anota
$$\frac{\n{1}{280}}{\n{2}{14}}=20\qquad\frac{18}{50}=36\,\%$$
1 arriba | metros cuadrados
2 abajo | minutos
:::
**Las dos cifras son mejores que lo típico.** Ahora se mira pieza por pieza:

| Pieza | Pararon | De 50 |
|---|--:|--:|
| Maqueta de la entrada | 44 | 88 % |
| Video de 6 minutos | 20 | 40 % |
| Panel de texto del fondo | 6 | 12 % |

El panel tiene la idea principal de la exposición, y lo ve uno de cada ocho. **Se mueve la idea a la maqueta.**

## Problemas
### Ritmo de una sala
Una sala de 180 metros cuadrados retiene a la gente 6 minutos en promedio. ¿Cuál es su ritmo, en metros cuadrados por minuto?
:::respuesta 30
Correcto. Parecido a lo típico.
:::
:::si 1080
Multiplicaste. Va dividido.
:::
:::si 2
Son 60 minutos entre 30. El ritmo son metros entre minutos.
:::
:::pista
$180/6$.
:::
:::solución
$$\frac{180}6=30$$
:::
### Visitantes atentos
Una exposición tiene 12 piezas. De 40 personas, 9 pararon en siete o más, y 5 en seis exactas. ¿Qué porcentaje es de visitantes atentos?
:::respuesta 22.5
Correcto.
:::
:::si 35
Contaste a los de seis. Es la mitad justa, y se pide más de la mitad.
:::
:::si 9
Esas son las personas. Falta dividir entre 40.
:::
:::pista
$9/40$.
:::
:::solución
$$\frac9{40}=22.5\,\%$$
:::
### Sala larga y sala corta
Una sala temporal retiene 25 minutos y la permanente, 12. La temporal mide 900 metros cuadrados y la otra, 240. ¿Cuál se usa mejor?
:::opciones
- La permanente: 20 metros por minuto contra 36 :: Correcto. En la temporal la gente se queda más tiempo porque hay mucho más por recorrer.
- La temporal, porque se quedan el doble :: Es casi cuatro veces más grande.
- Igual :: El ritmo es muy distinto.
:::
:::pista
Divide los metros entre los minutos.
:::
:::solución
La primera. Con el porcentaje de atentos se confirma.
:::

## Cuándo no vale
- **Grupos con guía.** Van donde los llevan. Se estudian aparte.
- **Saber qué aprendieron.** Quedarse mucho ayuda y no lo asegura. Se pregunta a la salida.
- **Seguir solo a quien se ve interesado.** Si elige el observador, todo sale mejor de lo que es.
- **Privacidad.** Se avisa en la entrada que hay un estudio, no se graban caras y no se anota quién es.

## En R
```r
ritmo <- function(m2, min) m2 / min
c(ritmo(280, 14), 100 * 18 / 50)                       # 20 36
c(ritmo(900, 25), ritmo(240, 12))                      # 36 20
round(300 * 0.0929, 1)                                 # 27.9: 300 pies cuadrados, en metros
```

## Para el informe
:::anota
"Se siguió a {1:50 visitantes adultos sin guía, elegidos al cruzar la entrada}. {2:El 36 % se detuvo en más de la mitad de las piezas}. {3:El panel que resume la exposición lo miró el 12 %}."
1 arriba | a quiénes, y cómo se eligieron
2 abajo | el uso general
3 abajo | lo que hay que cambiar
:::

## Dónde leerlo
- <a href="https://informalscience.org/paying-more-attention-paying-attention/" target="_blank" rel="noreferrer">Serrell, prestar más atención a la atención</a>, abierto, en inglés. Los dos índices y su comparación entre exposiciones.
- <a href="https://informalscience.org/wp-content/uploads/2019/02/Seeing_tracking_and_timing.pdf" target="_blank" rel="noreferrer">Informe de seguimiento de una exposición</a>, abierto, en inglés. 110 visitantes, con las reglas para elegirlos y anotar.
