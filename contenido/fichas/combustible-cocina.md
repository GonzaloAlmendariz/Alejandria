---
en: primary cooking fuel, fuel stacking
simbolos: []
alias: [combustible para cocinar, cocina a leña, gas y leña, uso de varios combustibles, fuel stacking, clean cooking]
preguntas: ["¿Cuántos hogares dejaron la leña?", "¿Basta con preguntar el combustible principal?"]
respuesta: "La encuesta suele preguntar con qué cocina principalmente. Muchos usan gas y también leña, así que la cifra de cocina limpia sale más alta que la de hogares sin humo."
formula: |
  $$X=\n{1}{g}-\n{2}{y}$$
  1 abajo | su principal es limpio
  2 arriba | de ellos, usan también otro sucio
  lee | los que solo usan combustible limpio son los que lo tienen de principal, menos los que además usan otro.
figura: combustible-cocina
confunde:
  - [funciona-cocinas, "**\"El 78 % cocina con gas: el 78 % vive sin humo.\"** Es falso: muchos prenden la leña para los frijoles o el agua. En la otra ficha se evalúa repartir cocinas mejoradas. Aquí, cómo se pregunta qué se usa."]
---
## La idea
El censo pregunta "¿qué combustible usa **más** para cocinar?". La familia dice gas, y es verdad: el desayuno. Los domingos, y cuando el balón se acaba, cocina con leña.

**El indicador de Naciones Unidas usa esa pregunta** y la llama uso principal de combustibles limpios. En 2019, el 66 % de la población mundial. Es la que hay en casi todos los países.

**Su propia guía reconoce el problema.** Muchos hogares usan varios. Y también hay humo por calentar la casa o por alumbrarse con querosene.

**Usar varios no es un paso hacia el gas.** Muchas familias se quedan ahí por años, porque la leña no se paga, da otro sabor o calienta la cocina.

**Qué preguntar:**
1. **Todas** las cocinas que hay en la casa, una por una.
1. Con qué combustible se prendió cada una **ayer,** y cuánto tiempo.
1. Con qué se calienta el agua y la casa, y dónde.

## Un ejemplo resuelto
Son datos inventados, de 1000 hogares: 780 tienen el gas de principal, y 330 de ellos usaron leña en la semana:

:::anota
$$\n{1}{780}-\n{2}{330}=450$$
1 abajo | principal limpio, 78 %
2 arriba | usan también leña
:::
**Solo con gas cocina el 45 %.** Los otros 550 hogares tienen humo en casa: 220 que cocinan sobre todo con leña y 330 que la usan a veces.

**Importa para la salud.** Quien cocina con leña los domingos respira humo los domingos. Un estudio que mira solo el principal lo cuenta entre los que ya no tienen.

## Problemas
### Solo combustible limpio
De 600 hogares, 420 cocinan principalmente con gas. De ellos, 180 usan también leña. ¿Qué porcentaje de los 600 usa solo gas?
:::respuesta 40
Correcto.
:::
:::si 70
Ese es el principal. Falta quitar los que también usan leña.
:::
:::si 57.1
Dividiste entre los 420.
:::
:::pista
$(420-180)/600$.
:::
:::solución
$$\frac{240}{600}=40\,\%$$
:::
### Horas de humo
Un hogar cocina 3 horas al día. Seis días usa gas y el domingo, leña. ¿Qué porcentaje de las horas de cocina es con leña?
:::respuesta 14.3 0.1
Correcto. Y su respuesta en el censo es "gas".
:::
:::si 3
Esas son las horas del domingo.
:::
:::si 16.7
Dividiste entre las horas con gas.
:::
:::pista
$3/21$.
:::
:::solución
$$\frac{3}{21}=14.3\,\%$$
:::
### Vale de gas
Un programa da un vale para el balón. El combustible principal cambia a gas en 25 puntos más de hogares. La leña comprada o recogida baja solo 10 %. ¿Qué se dice?
:::opciones
- El gas se sumó a la leña más de lo que la reemplazó :: Correcto. Se informa la leña usada y los hogares que la dejaron del todo.
- El programa eliminó la leña en 25 % de los hogares :: Cambió el principal. La leña sigue prendida.
- Que el dato de la leña está mal :: Es lo que se espera cuando se usan las dos.
:::
:::pista
¿Qué midió cada cifra?
:::
:::solución
La primera. Para el dinero del hogar también sirve saber cuántas horas de recoger leña se ahorraron.
:::

## Cuándo no vale
- **Medir el humo.** La encuesta dice qué se usa. El aire se mide con un sensor, y depende de la ventana y de la chimenea.
- **Comparar con el censo.** Se incluye también la pregunta del censo, igual, para poder comparar.
- **Una sola época.** En la helada se prende más leña.

## En R
```r
principal <- 780; tambien <- 330; hogares <- 1000
100 * c(principal = principal, solo = principal - tambien) / hogares     # 78 45
round(100 * 3 / 21, 1)                                                   # 14.3
```

## Para el informe
:::anota
"{1:El 78 % de los hogares cocina principalmente con gas}. {2:Solo con gas, el 45 %}. {3:Uno de cada tres hogares usa gas y leña}."
1 arriba | la cifra que se compara con el censo
2 abajo | los que dejaron el humo
3 abajo | a quién hablarle
:::

## Dónde leerlo
- <a href="https://pcbs.gov.ps/SDGs/Goal07/English/Metadata/070102.pdf" target="_blank" rel="noreferrer">Naciones Unidas, indicador 7.1.2</a>, abierto, en inglés. La definición y por qué se usa el principal.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8515214/" target="_blank" rel="noreferrer">Combustibles del hogar de 1990 a 2030</a>, abierto, en inglés. Las cifras del mundo y lo que no se sabe de los que usan varios.
