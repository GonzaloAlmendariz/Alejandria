---
en: marketing attribution, Shapley value
simbolos: ["v_1", "v_2"]
alias: [atribución, atribución de marketing, marketing attribution, valor de Shapley, Shapley value, último clic, last click, reparto del mérito]
preguntas: ["¿A qué canal le corresponde una venta?", "¿Cómo reparto el mérito entre dos acciones?"]
respuesta: "Reparte un resultado entre las acciones que lo lograron juntas. A cada una le toca lo que agrega en promedio, según entre primero o después de la otra."
formula: |
  $$\text{canal 1}=\frac{\n{1}{v_1}+(\n{2}{v_{12}}-\n{3}{v_2})}{2}$$
  1 arriba | ventas con el primer canal solo
  2 arriba | ventas con los dos
  3 abajo | ventas con el segundo solo
  lee | al primer canal le toca el promedio entre lo que logra solo y lo que agrega cuando ya está el otro.
figura: reparto-canales
confunde:
  - [contribucion, "Busca si un programa ayudó, entre otras causas. Aquí ya se sabe cuánto se logra con cada combinación y se reparte."]
  - [publicidad-ventas, "**\"El último clic se lleva la venta.\"** Es falso como medida del mérito. Premia al canal que está al final y castiga al que hizo conocer la marca."]
---
## La idea
Alguien oye un anuncio en la radio, ve otro en redes y compra. ¿De quién es la venta? Dársela al último es cómodo y arbitrario.

**Una regla más justa mira qué agrega cada uno.** Hay dos órdenes posibles:

1. Entra primero y se le da lo que logra solo: $v_1$.
1. Entra cuando el otro ya está y se le da lo que suma: $v_{12}-v_2$.

Se toma el promedio. Se llama **valor de Shapley**. Las partes siempre suman el total, y a quien no agrega nada le toca cero.

Aquí $v_1$ y $v_2$ son las ventas de más con cada canal solo, y $v_{12}$, con los dos.

Sirve para otras cosas: repartir el ahorro entre dos áreas o el mérito entre dos programas que llegan a las mismas familias.

## Un ejemplo resuelto
Datos inventados. La radio sola trae 40 ventas, las redes solas 60, y juntas 80:
:::anota
$$\frac{\n{1}{40}+(\n{2}{80}-\n{3}{60})}{2}=30$$
1 arriba | la radio sola
2 arriba | las dos
3 abajo | las redes solas
:::
A la radio le tocan 30 y a las redes 50. Suman 80.

Juntas logran menos que la suma, 100, porque 20 personas habrían comprado con cualquiera de las dos. La regla reparte ese cruce a medias.

**Para recortar se mira otra cosa.** Si se apaga la radio se pierden 20 ventas, no 30.

## Problemas
### Mérito del primer canal
El correo solo trae 100 ventas, los volantes solos 50 y los dos juntos 120. ¿Cuántas le tocan al correo?
:::respuesta 85
Correcto.
:::
:::si 100
Es lo que logra solo. Falta promediar con lo que agrega.
:::
:::si 70
Es lo que agrega si ya hay volantes. Falta promediar.
:::
:::pista
Promedio de 100 y de $120-50$.
:::
:::solución
$(100+70)/2=85$. A los volantes les tocan 35.
:::
### Canales que se ayudan
El primer canal solo trae 20 ventas, el segundo solo 30 y los dos juntos 70. ¿Cuántas le tocan al primero?
:::respuesta 30
Correcto. Más de lo que logra solo, porque juntos se potencian.
:::
:::si 20
Es lo que logra solo.
:::
:::si 35
Partiste el total en dos.
:::
:::pista
¿Cuánto agrega si el otro ya está?
:::
:::solución
$(20+40)/2=30$.
:::
### Origen de los datos
Una empresa calcula este reparto con los clics de sus clientes, sin haber apagado nunca un canal. ¿Qué problema hay?
:::opciones
- No sabe cuánto se vendería sin cada canal :: Correcto. Las ventas con cada canal son de personas distintas, que quizá comprarían igual. El reparto queda exacto sobre números dudosos.
- Ninguno, la fórmula es justa :: La fórmula reparte bien lo que recibe. Si los datos están mal, reparte mal.
- Que son más de dos canales :: Con más canales se promedian más órdenes. Eso se resuelve.
:::
:::pista
¿De dónde sale $v_1$?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Sin una prueba que apague cada canal,** es un reparto de clics. No dice qué causó las ventas.
- **Para decidir un recorte** importa cuánto se pierde al quitar el canal, no su parte.
- **Con diez canales hay 1024 combinaciones,** y casi ninguna se ha visto.
- **Lo que no deja rastro no recibe nada:** la recomendación de un amigo, el cartel en la calle.

## Para el informe
:::anota
"De las 80 ventas, {1:30 se asignan a la radio y 50 a las redes}. {2:Apagar la radio costaría 20}, porque parte de sus clientes llega igual por redes."
1 arriba | el reparto
2 abajo | la cifra para decidir
:::

## Dónde leerlo
- Zhao, Mahboobi y Bagheri, 2018, <a href="https://arxiv.org/pdf/1804.05327" target="_blank" rel="noreferrer">Shapley value methods for attribution modeling in online advertising</a>, en inglés. La fórmula y un caso con muchos canales.
