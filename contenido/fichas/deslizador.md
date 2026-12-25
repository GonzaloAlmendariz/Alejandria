---
en: slider scale, visual analogue scale
simbolos: [x, L]
alias: [barra deslizante, escala visual analógica, escala continua, slider, visual analogue scale, vas]
preguntas: ["¿Uso una barra o botones en la encuesta web?", "¿Un puntaje de 0 a 100 mide mejor que uno de 1 a 7?"]
respuesta: "La persona mueve una marca sobre una línea y sale un número de 0 a 100. Parece más exacto que unos botones, y tarda más y cansa a algunos."
formula: |
  $$\text{valor}=\frac{\n{1}{x}}{\n{2}{L}}\cdot100$$
  1 arriba | distancia desde el inicio hasta la marca
  2 abajo | largo de la línea
  lee | la distancia a la marca, dividida entre el largo de la línea, por cien.
figura: deslizador
confunde:
  - [escalas, "**\"Con 101 valores se mide con más detalle.\"** Es falso si la persona no distingue entre 71 y 74. En la otra ficha se elige cuántas opciones lleva una escala y qué palabras. Aquí, si se contesta con una barra o con botones."]
---
## La idea
Una barra se ve moderna y da un número fino. **La finura la pone la pantalla, y no la persona.** En un teléfono la línea mide unos 6 centímetros y la punta del dedo, casi uno.

**Una prueba en internet** repartió por sorteo a 779 personas entre barra y botones, con siete valores en los dos casos:

| | Barra | Botones |
|:--|--:|--:|
| Tiempo en contestar | 35 s | **16 s** |
| Abandonó ahí | 5.1 % | **0.8 %** |
| Abandonó, sin estudios universitarios completos | 4.5 % | **0.9 %** |

Es de 2001, con las computadoras de entonces. El trabajo extra sigue siendo el mismo: hay que apuntar, arrastrar y soltar.

**La posición de partida es el problema más serio.** Si la marca empieza en 50 y la persona no la toca, ¿opinó 50 o se la saltó? **La marca no debe aparecer hasta que se toca la línea.**

**Cuándo conviene.** Cuando se mide a la misma persona varias veces y se busca un cambio pequeño, como el dolor antes y después de una cura.

## Un ejemplo resuelto
Son datos inventados. En papel, la línea mide 10 cm y Ana pone la marca a 7.2 cm del inicio:
:::anota
$$\frac{7.2}{\n{1}{10}}\cdot100=72$$
1 abajo | se mide después de imprimir
:::
En el teléfono la línea mide 60 mm, y el dedo cubre 8. **Dentro del dedo caben 13 puntos:** $\frac{8}{60}\cdot100=13.3$. Entre 65 y 78, la persona no eligió.

Por eso se guarda el número y **se informa redondeado**: "cerca de 70".

## Problemas
### Línea de doce centímetros
La escala va de 0 a 10. La línea mide 12 cm y la marca está a 9 cm del inicio. ¿Qué valor es?
:::respuesta 7.5
Correcto.
:::
:::si 9
Leíste los centímetros. Eso vale solo si la línea mide 10.
:::
:::si 0.75
Es la parte de la línea. Falta llevarla a la escala de 0 a 10.
:::
:::pista
¿Qué parte de la línea recorrió?
:::
:::solución
$$\frac{9}{12}\cdot10=7.5$$
:::
### Muchos en cincuenta
La marca empieza en 50. El 30 % de las respuestas es exactamente 50. ¿Qué se concluye?
:::opciones
- No se puede separar a los neutrales de los que no contestaron :: Correcto. Si el programa guardó si se tocó la barra, se usa eso. Si no, se perdió.
- Que el 30 % es neutral :: Una parte puede no haber tocado nada.
- Que hay que borrar a ese 30 % :: Entre ellos hay gente que sí opina 50.
:::
:::pista
¿Qué valor guarda alguien que pasó de largo?
:::
:::solución
La primera.
:::
### Encuesta en un mercado
Se encuesta a comerciantes con sus propios celulares, muchos mayores de 60. ¿Barra o botones?
:::opciones
- Botones con palabras :: Correcto. Se tocan una vez, se leen y no exigen puntería.
- Barra, porque da más detalle :: Da más cifras y más abandonos.
- Barra con números de 0 a 100 :: Los números no resuelven el arrastre.
:::
:::pista
¿Qué movimiento pide cada una?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Lector de pantalla o temblor en la mano.** Hay barras que no se pueden mover sin ratón. Siempre va otra forma de contestar.
- **Se compara con una encuesta de botones.** Pasar de 1 a 7 a 0 a 100 no hace iguales las respuestas.
- **Se informa con decimales.** Un promedio de 68.4 en una escala así dice más de lo que se midió.
- **Papel fotocopiado.** La línea cambia de largo. Se mide en cada copia.

## En R
```r
valor <- function(x, L, max = 100) x / L * max
c(valor(7.2, 10), valor(9, 12, 10))          # 72.0 7.5
round(valor(8, 60), 1)                       # 13.3, lo que cubre un dedo
round(100 * c(20 / 391, 3 / 388), 1)         # 5.1 0.8, los abandonos de la prueba
```

## Para el informe
:::anota
"La satisfacción se midió {1:con una barra de 0 a 100, sin marca inicial}. {2:El promedio es cercano a 70}. {3:El 3 % no tocó la barra y cuenta como sin respuesta}."
1 arriba | no sugiere un valor
2 abajo | sin decimales
3 abajo | se distinguen
:::

## Dónde leerlo
- <a href="https://iscience.uni-konstanz.de/wp-content/uploads/2011/09/2011FunkeReipsThomas_final.pdf" target="_blank" rel="noreferrer">Funke, Reips y Thomas (2011)</a>, abierto y en inglés. La prueba con barra y botones.
