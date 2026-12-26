---
en: ecological inference, method of bounds, voter transitions
simbolos: []
alias: [trasvase de votos, transferencia de votos, segunda vuelta, inferencia ecológica, método de los límites, Duncan y Davis, ecological inference, method of bounds]
preguntas: ["¿A quién se fueron los votos de la primera vuelta?", "¿Qué se puede saber del voto de un grupo solo con las actas?"]
respuesta: "Es la parte de quienes votaron por una lista que después votó por otra. Las actas no la dicen, pero sí dan un mínimo y un máximo seguros."
formula: |
  $$\n{1}{\frac{m-(1-g)}{g}}\le b\le\n{2}{\frac{m}{g}}$$
  1 abajo | si los demás votaron todos por ella
  2 abajo | si nadie más votó por ella
  lee | la parte que se pasó está entre lo que sobra después de contar a todos los demás, y el total, los dos entre el tamaño del grupo.
figura: traspaso-votos
apuesta:
  p: "En una mesa, el 80 % votó por A en la primera vuelta. En la segunda, C sacó 60 %. ¿Qué se sabe de los que habían votado por A?"
  o: ["Que al menos la mitad votó por C", "Que el 60 % votó por C", "No se sabe nada"]
  x: "Los que no votaron por A son 20 de cada 100. Aunque todos eligieran a C, faltan 40 votos, y tienen que venir de A."
confunde:
  - [falacia-ecologica, "**\"C ganó donde A había ganado: los de A se pasaron a C.\"** Es falso como prueba: pudieron ser los demás. En la otra ficha se ve cómo un cuadro por zonas engaña. Aquí, lo que sí se puede asegurar con él."]
---
## Notación
En una mesa votaron las mismas personas en las dos vueltas. Son datos inventados.

- $g$ | **Parte que votó por A** en la primera vuelta. | $0.80$
- $m$ | **Parte que votó por C** en la segunda, entre todos. | $0.60$
- $b$ | **Parte de los de A que votó por C.** Es lo que se busca. | entre $0.50$ y $0.75$
- $u$ | **Parte de los demás que votó por C.** Tampoco se sabe. | entre $0$ y $1$

## Definición y supuestos
1. **Votaron las mismas personas** en las dos vueltas.
1. **Se conocen los totales,** $g$ y $m$, sin error. Son votos contados, no una encuesta.
1. **Hubo votos por A,** es decir, $g>0$.

No se supone nada sobre cómo piensa la gente.

## Teorema
La parte que se pasó cumple
$$\frac{m-(1-g)}{g}\le b\le\frac{m}{g}$$
Si el primer límite sale negativo, vale 0. Si el segundo pasa de 1, vale 1. **Con las actas no se puede decir nada más preciso:** cualquier valor entre los dos límites es posible.

## Demostración
**El plan.** Se escribe el total de C como suma de dos grupos. Se despeja lo que se busca. Después se usa lo único que se sabe del otro grupo: que su parte está entre 0 y 1.

### 1. El total viene de dos grupos
:::anota
$$m=\n{1}{g\,b}+\n{2}{(1-g)\,u}$$
1 arriba | los que venían de A
2 abajo | los que venían de los demás
:::
:::usa promedio-grupo ficha
El total es lo de cada grupo por lo que pesa el grupo.
:::
:::cuenta Con los datos
$0.60=0.80\,b+0.20\,u$.
:::
### 2. Se despeja
Se pasa el otro grupo restando y se divide entre $g$, que no es cero:
$$b=\frac{m-(1-g)\,u}{g}$$
:::cuenta Con los datos
$b=(0.60-0.20\,u)/0.80$.
:::
### 3. El otro grupo, en sus extremos
$b$ baja cuando $u$ sube. Entonces sus extremos están en los de $u$:
- con $u=0$, nadie más votó por C, y $b=m/g$;
- con $u=1$, todos los demás votaron por C, y $b=(m-(1-g))/g$.

:::cuenta Con los datos
$0.60/0.80=0.75$ y $0.40/0.80=0.50$.
:::
### 4. También es una parte
$b$ no puede ser menor que 0 ni mayor que 1. Si un límite se sale, se corta ahí.

### 5. Todo lo del medio es posible
Cuando $u$ recorre los valores de 0 a 1, $b$ recorre sin saltos los que hay entre los dos límites. A cada uno le corresponde una votación que daría las mismas actas.

**Queda probado.**
:::cuenta Con los datos
$b=0.65$ se logra con $u=0.40$: $0.80\cdot0.65+0.20\cdot0.40=0.60$.
:::

## Un ejemplo resuelto
Dos mesas de 200 votos cada una:

| Mesa | A, 1.ª vuelta | C, 2.ª vuelta | De A a C, mínimo | De A a C, máximo |
|:--|--:|--:|--:|--:|
| Barrio alto | 160 | 120 | 80 | 120 |
| Barrio bajo | 40 | 60 | 0 | 40 |
| **Las dos** | **200** | **180** | **80** | **160** |

En la mesa del barrio alto hay 40 personas que no eligieron a A. Si todas votaron por C, quedan 80 votos que tienen que venir de A.
:::anota
$$\frac{\n{1}{80}}{200}=40\,\%\qquad\frac{\n{2}{160}}{200}=80\,\%$$
1 arriba | el mínimo de las dos mesas
2 arriba | el máximo
:::
**Entre 40 y 80 % de los votos de A pasaron a C.** Eso es seguro.

**Mirar mesa por mesa ayuda.** Solo con los totales, 200 y 180 de 400, los límites serían 0 y 90 %. Las mesas donde casi todos votaron por A son las que más informan.

## Problemas
### Límite de abajo
En una mesa, el 70 % votó por A y después C sacó el 50 %. ¿Qué porcentaje de los de A votó por C, como mínimo?
:::respuesta 28.6 0.1
Correcto.
:::
:::si 71.4
Ese es el máximo.
:::
:::si 20
Falta dividir entre el tamaño del grupo, 0.70.
:::
:::pista
$(0.50-0.30)/0.70$.
:::
:::solución
$$\frac{0.50-0.30}{0.70}=28.6\,\%$$
:::
### Límite de arriba
El 60 % votó por A y después C sacó el 45 %. ¿Qué porcentaje de los de A votó por C, como máximo?
:::respuesta 75
Correcto.
:::
:::si 45
Esa es la parte de todos, no la de los de A.
:::
:::si 8.3
Ese es el mínimo.
:::
:::pista
$0.45/0.60$.
:::
:::solución
$$\frac{0.45}{0.60}=75\,\%$$
:::
### Votos seguros
En una mesa de 250 votos, A sacó 200 y después C sacó 170. ¿Cuántos votos de A pasaron a C, por lo menos?
:::respuesta 120
Correcto. Los demás son 50.
:::
:::si 170
Ese es el máximo, si ninguno de los demás votó por C.
:::
:::si 30
Restaste los totales. Eso no dice quién votó qué.
:::
:::pista
Aunque los 50 restantes votaran por C, faltan votos.
:::
:::solución
$$170-(250-200)=120$$
:::
### Mesa que más informa
Se quiere saber cómo votaron en la segunda vuelta los que eligieron a A. ¿Qué mesas sirven más?
:::opciones
- Aquellas donde A sacó casi todos los votos :: Correcto. Quedan pocos de otros, y los límites se juntan.
- Aquellas donde A sacó la mitad :: Los demás son tantos que pueden explicar casi cualquier resultado.
- Aquellas donde A casi no sacó votos :: Ahí los límites suelen ser 0 y 100 %.
:::
:::pista
¿Dónde hay menos gente que pueda confundir la cuenta?
:::
:::solución
La primera. Con $g=0.95$, los límites se separan como mucho $0.05/0.95$, unos 5 puntos. Pero dicen cómo votaron los de A en esas mesas, que pueden ser distintos del resto.
:::

## Cuándo no vale
- **No votaron las mismas personas.** Entre una vuelta y otra cambia quién va. Se agrega "no votó" como una opción más, o se dice que falta.
- **Los límites salen muy separados.** Es lo que hay. Los métodos que dan una sola cifra agregan un supuesto, como que los de A votan igual en todas las mesas.
- **Una encuesta por mesa.** Si $g$ o $m$ vienen de una encuesta, tienen error, y los límites dejan de ser seguros.
- **Para saberlo mejor** se pregunta a las mismas personas en las dos vueltas. Los límites sirven entonces para revisar esa encuesta.

## En R
```r
lim <- function(g, m) c(min = pmax(0, (m - (1 - g)) / g), max = pmin(1, m / g))
round(lim(0.8, 0.6), 2)                                        # 0.50 y 0.75
g <- c(.8, .2); m <- c(.6, .3); n <- c(200, 200)
bajo <- pmax(0, m - (1 - g)) * n; alto <- pmin(g, m) * n
100 * c(sum(bajo), sum(alto)) / sum(g * n)                     # 40 y 80
```

## Para el informe
:::anota
"Según las actas, {1:entre 40 y 80 % de quienes votaron por A eligió a C} en la segunda vuelta. {2:Es un rango seguro, no un margen de error}. {3:La encuesta posterior dio 62 %, dentro del rango}."
1 arriba | el rango
2 abajo | no depende del azar
3 abajo | para qué sirve
:::

## Dónde leerlo
- <a href="https://bstewart.scholar.princeton.edu/document/80" target="_blank" rel="noreferrer">Notas sobre inferencia ecológica, Universidad de Princeton</a>, abiertas, en inglés. Los límites, de Duncan y Davis (1953), y los métodos que vinieron después.

## Explícalo sin mirar
1. De dónde sale el mínimo.
1. Por qué el máximo no puede pasar de 1.
1. Por qué conviene mirar mesa por mesa.
1. Qué agregan los métodos que dan una sola cifra.
:::modelo De dónde sale el mínimo.
Se le regala a C todo lo que se pueda de los otros votantes.
- Los que no votaron por A son $1-g$.
- Si todos votaron por C y aun así faltan votos, los que faltan vienen de A.
- Esos votos se dividen entre el tamaño del grupo de A.
falta | Que si no falta ningún voto, el mínimo es cero.
:::
