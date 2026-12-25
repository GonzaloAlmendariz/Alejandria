---
en: rarefaction, species richness
simbolos: []
alias: [rarefacción, riqueza de especies, curva de acumulación, acumulación de especies, número de especies, rarefaction, species accumulation curve, comparar variedad]
preguntas: ["¿Cómo comparo la variedad de dos lugares con muestras distintas?", "¿Por qué salen más tipos cuando reviso más?"]
respuesta: "Es comparar la variedad de dos lugares a igual cantidad revisada. Quien revisa más encuentra más tipos, así que la muestra grande se lleva al tamaño de la chica."
formula: |
  $$E=\sum_i(1-\n{1}{q_i})$$
  1 abajo | probabilidad de no ver el tipo $i$
  lee | los tipos esperados son la suma de la probabilidad de ver cada uno.
figura: especies-comparables
confunde:
  - [temas-no-vistos, "**\"En un lugar hay 10 especies y en otro 7: el primero es más variado.\"** Es falso si en el primero se revisó más. En la otra ficha se calcula lo que falta por ver. Aquí se quita lo que sobra de esfuerzo."]
---
## La idea
Un equipo identifica 100 árboles en el bosque A y encuentra 10 especies. En el B identifica 25 y encuentra 7. **¿Cuál es más variado? Todavía no se sabe.** En los primeros árboles casi todo es nuevo. Después, lo nuevo aparece cada vez menos.

**No se divide.** Diez especies en 100 árboles no son 0.1 por árbol: el árbol 101 casi seguro repite.

**Se lleva la muestra grande al tamaño de la chica.** Se imagina que de los 100 árboles se sacan 25 al azar y se cuenta cuántas especies saldrían en promedio. Ese paso se llama **rarefacción**. No hace falta sortear: cada especie se ve con cierta probabilidad, y se suman.

**Tomar menos árboles de A pierde datos, y no hay alternativa simple.** Se puede hacer al revés y estimar cuánto daría B con más, pero ahí ya se está suponiendo.

**Sirve lejos del bosque:** tipos de reclamo en dos oficinas con distinto número de reclamos, oficios en dos distritos, causas de queja en dos hospitales.

## Un ejemplo resuelto
Son datos inventados. Los 100 árboles de A se reparten así: 40, 20, 15, 10, 6, 4, 2, 1, 1 y 1. Si se sacan 25:

| Árboles de la especie en A | Probabilidad de verla |
|--:|--:|
| 40 | casi 100 % |
| 10 | 95.2 % |
| 6 | 83.1 % |
| 4 | 69.0 % |
| 2 | 43.9 % |
| 1 | 25 % |

Sumando las diez:
:::anota
$$\n{1}{E}=\n{2}{6.7}\text{ especies en 25 árboles}$$
1 arriba | tipos esperados en A
2 abajo | contra 7 en B
:::
**Los dos bosques son igual de variados, hasta donde se ve.** Las 10 de A salían de haber mirado cuatro veces más.

**La que tiene un solo árbol** se ve con probabilidad 25/100. Es la cuenta más simple, y las demás siguen la misma idea.

## Problemas
### Especies esperadas
Una muestra se reduce a 20 árboles. Las probabilidades de no ver a cada una de las cuatro especies son 0, 0.1, 0.4 y 0.7. ¿Cuántas especies se esperan?
:::respuesta 2.8
Correcto.
:::
:::si 1.2
Esas son las que se espera no ver.
:::
:::si 4
Eso sería verlas todas siempre.
:::
:::pista
$1+0.9+0.6+0.3$.
:::
:::solución
$$1+0.9+0.6+0.3=2.8$$
:::
### Una especie poco común
Una especie es el 5 % de los árboles de un bosque muy grande. Se identifican 30 al azar. ¿Con qué probabilidad, en porcentaje, sale al menos uno?
:::respuesta 78.5 0.2
Correcto. Una de cada cinco veces se diría que no está.
:::
:::si 21.5
Esa es la de no verla.
:::
:::si 5
Esa es la probabilidad en un solo árbol. Son treinta.
:::
:::pista
$1-0.95^{30}$.
:::
:::solución
$$1-0.215=78.5\,\%$$
:::
### Dos oficinas de reclamos
La oficina central recibió 5000 reclamos de 40 tipos. La de un distrito recibió 300, de 25 tipos. Alguien concluye que en el distrito hay menos variedad de problemas. ¿Qué se hace?
:::opciones
- Calcular cuántos tipos saldrían en 300 reclamos al azar de la central, y comparar con 25 :: Correcto. Si salen unos 25, la variedad es parecida.
- Dividir los tipos entre los reclamos de cada una :: Daría 0.008 y 0.083, y el distrito parecería diez veces más variado. Los tipos no crecen en proporción.
- Nada, 40 es más que 25 :: Con dieciséis veces más reclamos, lo raro es que no hubiera más tipos.
:::
:::pista
¿Con cuántos reclamos se contó en cada una?
:::
:::solución
La primera. Y se usa la misma lista de tipos en las dos oficinas.
:::

## Cuándo no vale
- **Métodos distintos.** Si en un lugar se usó red y en otro se miró, la diferencia puede ser del método.
- **Los tipos vienen en grupos.** Si las parcelas agrupan especies, se sacan parcelas enteras al azar, y no árboles sueltos.
- **Muestras muy chicas.** Con menos de 20 por lugar, casi cualquier par de lugares sale parecido.
- **Curvas que se cruzan.** Uno puede ganar con 25 y perder con 200. Se dibujan las dos.
- **Qué tan parejo es.** Dos bosques con 7 especies pueden ser muy distintos. Eso lo mira la [[diversidad-efectiva|diversidad]].

## En R
```r
a <- c(40, 20, 15, 10, 6, 4, 2, 1, 1, 1)
ver <- 1 - choose(sum(a) - a, 25) / choose(sum(a), 25)
round(100 * ver, 1)                 # 100.0 99.9 99.1 95.2 83.1 69.0 43.9 25.0 25.0 25.0
round(sum(ver), 1)                  # 6.7
round(100 * (1 - 0.95^30), 1)       # 78.5
```
El paquete `vegan` lo hace con `rarefy(a, 25)`, y agrega el error.

## Para el informe
:::anota
"Se hallaron 10 especies en A y 7 en B. {1:En A se identificaron 100 árboles y en B, 25}. {2:A igual número de árboles, 25, en A se esperan 6.7}: {3:no se ve una diferencia}."
1 arriba | el esfuerzo de cada lugar, a la vista
2 abajo | la comparación justa
3 abajo | con esta muestra
:::

## Dónde leerlo
- <a href="https://faculty.fiu.edu/~trexlerj/Advanced_Ecology/Gotelli_Colwell.pdf" target="_blank" rel="noreferrer">Gotelli y Colwell, estimación de la riqueza de especies</a>, abierto, en inglés. Por qué no se divide, y qué hacer cuando los datos vienen por parcelas.
