---
en: reduced coping strategies index, rCSI
simbolos: []
alias: [índice de estrategias de afrontamiento, rCSI, coping strategies index, comer menos por falta de dinero, seguridad alimentaria en emergencias]
preguntas: ["¿Qué hace un hogar cuando no le alcanza para comer?", "¿Cómo se mide el hambre en una emergencia?"]
respuesta: "Se pregunta cuántos días de los últimos siete el hogar hizo cinco cosas por falta de comida o de dinero. Cada una pesa según su gravedad, y se suman."
formula: |
  $$C=\n{1}{d_1+d_2+d_3}+2\,\n{2}{d_4}+3\,\n{3}{d_5}$$
  1 abajo | días con comida peor, porciones chicas o menos comidas
  2 arriba | días en que pidieron prestado
  3 abajo | días en que los adultos comieron menos por los niños
  lee | los días de cada estrategia, por su peso, sumados.
figura: estrategias-comida
confunde:
  - [hambre, "**\"Si el índice baja, el hambre bajó.\"** Es falso a veces: también baja cuando ya no hay a quién pedir prestado. La otra ficha usa preguntas sobre preocupación y falta de comida en un año. Esta mira qué hizo el hogar en una semana."]
---
## La idea
Antes de quedarse sin comer, un hogar hace cosas: compra lo más barato, sirve menos, pide prestado. Contar esos días es más fácil que preguntar por el hambre.

**"En los últimos siete días, ¿cuántos días tuvieron que...?"**

| Estrategia | Peso |
|:--|--:|
| Comer alimentos más baratos o que les gustan menos | 1 |
| Servir porciones más chicas | 1 |
| Comer menos veces al día | 1 |
| Pedir comida prestada o ayuda a familiares o amigos | 2 |
| Que los adultos coman menos para que coman los niños | 3 |

Con siete días en todo, el máximo es $7\cdot(1+1+1+2+3)=56$.

**Cómo se lee.** La clasificación internacional de emergencias alimentarias usa estos cortes:

- **De 0 a 3:** sin problema o muy leve.
- **De 4 a 18:** el hogar está presionado.
- **19 o más:** crisis. Desde 43, algo más grave.

**Los pesos son los mismos en todas partes.** Eso permite comparar lugares y meses. Es rápido, y por eso se usa para seguir una emergencia semana a semana.

## Un ejemplo resuelto
Son datos inventados. En una semana, un hogar compró más barato 5 días, sirvió menos 3 días, se saltó comidas 2 días, pidió prestado 1 día y los adultos comieron menos 2 días.
:::anota
$$5+3+2+2\cdot\n{1}{1}+3\cdot\n{2}{2}=18$$
1 abajo | un día pidieron prestado
2 arriba | dos días de adultos pesan seis
:::
**Está en 18, a un punto de la crisis.** Un día más de cualquiera de las cinco lo pasa.

Por eso no se informa solo el porcentaje sobre 19. También va el promedio y cuántos están cerca.

## Problemas
### Índice de un hogar
En la semana: comida más barata 4 días, porciones chicas 3, menos comidas 0, prestado 2 y adultos que comen menos 1. ¿Cuánto vale el índice?
:::respuesta 14
Correcto.
:::
:::si 10
Sumaste los días. Faltan los pesos de 2 y de 3.
:::
:::si 12
A los adultos que comen menos les falta su peso de 3.
:::
:::pista
$4+3+0+2\cdot2+3\cdot1$.
:::
:::solución
$$4+3+0+4+3=14$$
:::
### Un día más
Un hogar tiene 17 puntos. Los adultos dejan de comer un día más para que coman los niños. ¿Cuánto vale ahora?
:::respuesta 20
Correcto. Un solo día lo pasó a crisis.
:::
:::si 18
Ese día pesa 3.
:::
:::si 19
Ese día pesa 3. El de pedir prestado pesa 2.
:::
:::pista
$17+3$.
:::
:::solución
$$17+3=20$$
:::
### Baja en plena sequía
Tras seis meses de sequía, el índice bajó de 26 a 15. Los mercados están vacíos. ¿Cómo se lee?
:::opciones
- Con cuidado: quizá ya no hay a quién pedir ni qué recortar :: Correcto. En crisis largas y graves el índice puede hacer que todo parezca mejor.
- La ayuda funcionó :: Puede ser, y con los mercados vacíos hace falta otra medida.
- El cuestionario está mal traducido :: Lo estaría también en la primera ronda.
:::
:::pista
¿Qué se necesita para pedir prestado?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La crisis es muy grave o muy larga.** Se agotan las estrategias y el índice baja. Se usa junto con preguntas de hambre directas.
- **Se hace por otras razones.** Comer menos por dieta o por ayuno no cuenta. La pregunta dice "por falta de comida o de dinero".
- **Cambia la temporada.** Antes de la cosecha sube todos los años. Se compara con el mismo mes.
- **No hay niños en el hogar.** La estrategia que más pesa no se puede dar, y el índice sale más bajo.

## En R
```r
indice <- function(barato, porcion, veces, prestado, adultos) barato + porcion + veces + 2 * prestado + 3 * adultos
v <- c(indice(5, 3, 2, 1, 2), indice(4, 3, 0, 2, 1), indice(7, 7, 7, 7, 7), 17 + 3)
v                                                              # 18 14 56 20
cut(v, c(-1, 3, 18, 42, 56), c("leve", "presionado", "crisis", "grave"))
```

## Para el informe
:::anota
"El {1:15 % de los hogares tiene un índice de 19 o más}, y {2:otro 12 % está entre 15 y 18}. {3:Se preguntó en la semana previa a la cosecha}."
1 arriba | en crisis
2 abajo | muy cerca
3 abajo | la época cambia el número
:::

## Dónde leerlo
- <a href="https://fscluster.org/handbook/Section_two_rcsi.html" target="_blank" rel="noreferrer">Manual del grupo de seguridad alimentaria</a>, abierto y en inglés. Los cortes y cuándo no confiar en el índice.
- <a href="https://bookdown.org/billyolander/bookdown-demo/reduced-coping-strategy-index-rcsi.html" target="_blank" rel="noreferrer">Cálculo del índice paso a paso</a>, abierto y en inglés. Las cinco preguntas, los pesos y el código.
- <a href="https://vamresources.manuals.wfp.org/docs/reduced-coping-strategies-index" target="_blank" rel="noreferrer">Programa Mundial de Alimentos</a>, abierto y en inglés. Cuestionarios y guías.
