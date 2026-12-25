---
en: market basket analysis, lift
simbolos: ["P(A)", "P(B)"]
alias: [canasta de compra, market basket analysis, reglas de asociación, lift, confianza de una regla, soporte, productos que se compran juntos]
preguntas: ["¿Qué productos se compran juntos?", "¿Qué es el lift?"]
respuesta: "Compara cuántas veces dos productos salen en la misma compra con cuántas saldrían por casualidad. Más de 1 quiere decir que se buscan; menos de 1, que se evitan."
formula: |
  $$\text{lift}=\frac{\n{1}{P(A\text{ y }B)}}{\n{2}{P(A)}\cdot\n{3}{P(B)}}$$
  1 arriba | parte de las compras que lleva los dos
  2 abajo | parte que lleva el primero
  3 abajo | parte que lleva el segundo
  lee | el lift es la parte que lleva los dos, entre lo que se esperaría si no tuvieran relación.
figura: canasta-compra
confunde:
  - [condicional, "**\"El 75 % de quienes llevan té lleva café, así que el té empuja al café.\"** Es falso si 80 % de todos lleva café. Entre quienes llevan té hay menos, no más."]
  - [independencia, "Un lift de 1 es eso: llevar uno no dice nada del otro."]
---
## La idea
Una tienda guarda cada boleta y quiere saber qué va con qué. **Lo que más se repite no sirve,** porque los productos que lleva casi todo el mundo aparecen junto a cualquier cosa.

Se compara con la casualidad. Si 60 % de las boletas tiene pan y 20 % mantequilla, sin ninguna relación las dos saldrían en $0.6\cdot0.2=12$ % de las boletas. $P(A)$ y $P(B)$ son esas partes, y $P(A\text{ y }B)$ es la que de verdad lleva las dos.

El cociente se llama **lift**:

| Lift | Qué dice |
|:--|:--|
| Más de 1 | salen juntos más de lo esperado |
| 1 | no hay relación |
| Menos de 1 | quien lleva uno lleva menos el otro |

## Un ejemplo resuelto
Datos inventados. De 1000 boletas, 600 tienen pan, 200 mantequilla y 150 las dos:
:::anota
$$\frac{\n{1}{0.15}}{\n{2}{0.60}\cdot\n{3}{0.20}}=1.25$$
1 arriba | las dos en la boleta
2 abajo | pan
3 abajo | mantequilla
:::
Salen juntas 25 % más de lo esperado.

Ahora arroz, en 800 boletas, y vinagre, en 100. Las dos juntas, en 75. **El 75 % de quienes llevan vinagre lleva arroz,** y parece una gran relación. El lift es $0.075/(0.8\cdot0.1)=0.94$: llevan arroz un poco menos que los demás.

## Problemas
### Lift de dos productos
De 2000 boletas, 400 tienen pasta, 500 tienen salsa y 200 las dos. ¿Cuál es el lift?
:::respuesta 2
Correcto.
:::
:::si 0.5
Es la parte de quienes llevan pasta que también lleva salsa. Falta compararla con el 25 % general.
:::
:::si 0.1
Es la parte de las boletas que lleva las dos.
:::
:::pista
Pasa los tres números a partes del total.
:::
:::solución
$0.10/(0.20\cdot0.25)=2$.
:::
### Productos que se reemplazan
El 30 % de las boletas lleva una marca de gaseosa y el 50 %, otra. El 12 % lleva las dos. ¿Cuál es el lift?
:::respuesta 0.8
Correcto. Quien lleva una lleva menos la otra.
:::
:::si 0.4
Dividiste solo entre 0.30.
:::
:::si 0.15
Es lo que se esperaría por casualidad.
:::
:::pista
Lo esperado es $0.3\cdot0.5$.
:::
:::solución
$0.12/0.15=0.8$.
:::
### Cambio de góndola
Pasta y salsa tienen un lift de 2. ¿Ponerlas juntas hará vender más?
:::opciones
- No se sabe: ya se compran juntas estando separadas :: Correcto. Quizá se vendan igual. Se prueba en unas tiendas y en otras no.
- Sí, el doble :: El 2 compara con la casualidad. No predice lo que pasará al moverlas.
- No, conviene separarlas :: Es una idea que también usan algunas tiendas, para que se recorra más. También habría que probarla.
:::
:::pista
¿El dato viene de mover algo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Con productos raros** el lift sale enorme por dos o tres boletas. Se pide un mínimo de casos.
- **Con mil productos hay medio millón de parejas,** y muchas destacan por azar. Ve [[muchas|muchas pruebas a la vez]].
- **Las ofertas crean parejas.** Si se vendieron en combo, el lift mide el combo.
- **La época las une.** Panetón y chocolate salen juntos porque es diciembre.

## Para el informe
:::anota
"Pasta y salsa salen juntas {1:el doble de lo esperado por casualidad}, en 200 de 2000 boletas. {2:No prueba que juntarlas en el estante venda más}."
1 arriba | el lift, en palabras
2 abajo | lo que falta probar
:::

## Dónde leerlo
- Tan, Steinbach y otros, <a href="https://www-users.cse.umn.edu/~kumar001/dmbook/ch5_association_analysis.pdf" target="_blank" rel="noreferrer">capítulo sobre análisis de asociación</a>, en inglés. Las tres medidas y el caso del té y el café. Se leyó salvo el tramo final.
