---
en: master sample
simbolos: []
alias: [muestra maestra, master sample, marco maestro, muestra compartida entre encuestas, submuestra de zonas, programa de encuestas]
preguntas: ["¿Puedo usar las mismas zonas para varias encuestas?", "¿Cada estudio tiene que empezar de cero?"]
respuesta: "Es un grupo grande de zonas que se sortea una vez y se mantiene al día. Cada encuesta toma de ahí una parte, sin rehacer mapas ni listados."
formula: |
  $$\pi=\n{1}{\pi_{\text{maestra}}}\cdot\n{2}{\pi_{\text{zona}}}\cdot\n{3}{\pi_{\text{vivienda}}}$$
  1 abajo | la zona entra a la muestra maestra
  2 arriba | la encuesta toma esa zona
  3 abajo | la vivienda sale en la zona
  lee | la probabilidad de una vivienda es el producto de las tres selecciones.
figura: muestra-maestra
confunde:
  - [marco, "**\"La muestra maestra es la lista de todo el país.\"** Es falso. La lista completa es el marco, y está en la otra ficha. La muestra maestra ya es una muestra: unas zonas sorteadas de ese marco, que se usan muchas veces."]
---
## La idea
Una consultora hace seis encuestas al año en la misma región. En cada una sortea zonas, consigue mapas, pide permisos y lista viviendas. Eso cuesta más que las entrevistas.

**Con una muestra maestra se hace una vez.** Se sortean, por ejemplo, 300 zonas. Se listan sus viviendas y se contrata gente que viva cerca. Después, cada encuesta toma 60 o 100 de esas zonas, también por sorteo.

**Lo que se gana:**
- Los mapas y los listados se pagan entre todas.
- El campo empieza antes, porque ya hay contactos.
- Dos encuestas en las mismas zonas se pueden cruzar.

**Lo que se arriesga:**
- **Se gastan las viviendas.** Una zona de 100 viviendas no aguanta diez encuestas de 15.
- **Envejece.** Se construyen casas nuevas que no están en la lista. Un manual de Naciones Unidas cuenta que suele perder eficiencia a los 3 o 4 años. Lesoto la cambia cada tres.
- **No sirve para todo.** Si se busca un grupo que vive junto en pocos sitios, puede no haber ni una zona suya.

**Conviene a quien hace encuestas seguido.** Para un estudio cada dos años no se recupera el gasto.

## Un ejemplo resuelto
Son datos inventados. La región tiene 6000 zonas parecidas y se sortean 300 para la muestra maestra. Una encuesta toma 60 de ellas y, en cada una, 10 de sus 100 viviendas:

:::anota
$$\n{1}{\frac{300}{6000}}\cdot\n{2}{\frac{60}{300}}\cdot\n{3}{\frac{10}{100}}=0.001$$
1 abajo | muestra maestra
2 arriba | esta encuesta
3 abajo | viviendas
:::
**Cada vivienda representa a 1000.** Es lo mismo que sortear 60 zonas entre 6000: el paso intermedio no cambia el peso.

**El gasto.** Listar una zona cuesta 400 soles. Seis encuestas de 60 zonas por separado listan 360 y cuestan 144 000 soles. Con la muestra maestra se listan 300 y cuestan 120 000. Con diez encuestas al año, serían 240 000 contra los mismos 120 000.

## Problemas
### Peso de una vivienda
Una muestra maestra tomó 200 de 4000 zonas. Una encuesta usa 50 de esas 200 y entrevista 8 de las 80 viviendas de cada una. ¿A cuántas viviendas representa cada entrevista?
:::respuesta 800
Correcto.
:::
:::si 40
Contaste solo la segunda y la tercera selección. Falta que la zona entrara a la muestra maestra.
:::
:::si 200
Contaste la primera y la tercera. Falta que la encuesta tomara esa zona.
:::
:::pista
Las tres probabilidades son 0.05, 0.25 y 0.10.
:::
:::solución
$$0.05\cdot0.25\cdot0.10=0.00125\qquad\frac1{0.00125}=800$$
:::
### Viviendas que alcanzan
Una zona tiene 120 viviendas. Cada encuesta visita 12 y no se quiere tocar dos veces la misma casa en tres años. Se hacen 5 encuestas al año, y cada una usa la mitad de las zonas. ¿Cuántas viviendas de esa zona se visitan, en promedio, en tres años?
:::respuesta 90
Correcto. Alcanzan, y quedan 30 de reserva.
:::
:::si 180
Olvidaste que cada encuesta usa la mitad de las zonas.
:::
:::si 30
Ese es el gasto de un año, o lo que sobra al final.
:::
:::pista
En tres años hay 15 encuestas, y a la zona le tocan la mitad.
:::
:::solución
$$15\cdot0.5\cdot12=90$$
Con zonas de 80 viviendas no alcanzaría.
:::
### Encuesta de un grupo concentrado
Se pide una encuesta a familias pescadoras, que viven en unos pocos distritos de la costa. ¿Sirve la muestra maestra de la región?
:::opciones
- Casi nada, porque puede tener muy pocas zonas pescadoras :: Correcto. Se hace una lista propia de caletas y se sortea ahí.
- Sí, porque representa a toda la región :: Representa a la región. Para un grupo pequeño y junto en pocos sitios, casi no trae casos.
- Sí, si se entrevistan más viviendas por zona :: Más viviendas en zonas donde no hay pescadores no ayudan.
:::
:::pista
¿En cuántas de las 300 zonas habría pescadores?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Las viviendas nuevas no están.** Se vuelve a listar la zona antes de cada encuesta, o al menos cada dos o tres años.
- **La gente reconoce al encuestador.** Aunque se cambie de casa, los vecinos hablan, y las respuestas pueden cambiar.
- **Se elige qué zonas usar.** Si una encuesta toma las más cómodas, deja de ser una muestra de la región. También ese paso va por sorteo.
- **Todas las encuestas comparten su mala suerte.** Si las 300 zonas salieron algo más ricas, todas lo heredan.

## En R
```r
1 / (300/6000 * 60/300 * 10/100)          # 1000
1 / (200/4000 * 50/200 * 8/80)            # 800
400 * c(separadas = 6 * 60, maestra = 300, diez = 10 * 60)     # 144000 120000 240000
```

## Para el informe
:::anota
"Las zonas provienen de {1:una muestra maestra de 300 zonas, sorteada en 2025}. Para este estudio se tomó {2:una submuestra al azar de 60}. {3:Los listados se actualizaron en marzo}."
1 arriba | de dónde salen
2 abajo | la segunda selección
3 abajo | lo primero que pregunta quien revisa
:::

## Dónde leerlo
- <a href="https://unstats.un.org/unsd/hhsurveys/pdf/Chapter_5.pdf" target="_blank" rel="noreferrer">Pettersson, en un manual de Naciones Unidas</a>, abierto y en inglés. Cómo se arma, cada cuánto se cambia y ejemplos de países.
- <a href="https://unstats.un.org/unsd/demographic/meetings/egm/Sampling_1203/docs/no_3.pdf" target="_blank" rel="noreferrer">Naciones Unidas, sobre marcos y muestras maestras</a>, abierto y en inglés. Cuántas viviendas reservar por zona.
