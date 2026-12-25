---
en: brand penetration, purchase frequency, double jeopardy
simbolos: [b, w, "w₀"]
alias: [penetración de marca, frecuencia de compra, doble desventaja, doble castigo, participación de mercado, lealtad de marca, double jeopardy, market share]
preguntas: ["¿Por qué mi marca chica también tiene clientes menos fieles?", "¿Crezco con más clientes o con clientes que compren más?", "¿De qué depende la participación de mercado?"]
respuesta: "Es la parte de los hogares que compró la marca al menos una vez. Las marcas chicas tienen pocos compradores, y además esos compradores las compran un poco menos."
formula: |
  $$w=\frac{\n{1}{w_0}}{1-\n{2}{b}}$$
  1 arriba | un número propio del rubro
  2 abajo | parte de los hogares que la compra
  lee | mientras más hogares compran la marca, más veces la compra cada uno.
figura: penetracion-marca
confunde:
  - [importancia-desempeno, "**\"Nuestros clientes compran poco: falta un programa de fidelidad.\"** Es falso si la marca es chica. Todas las chicas tienen ese problema. En la otra ficha se decide qué mejorar del servicio, según lo que pesa y cómo se califica."]
---
## La idea
Las ventas de una marca salen de tres cosas: cuántos hogares hay, qué parte la compra y cuántas veces.

**Las marcas chicas pierden dos veces.** Tienen menos compradores, y los que tienen la compran menos seguido. Se le llama doble desventaja, y se ha visto en muchos rubros y países.

**No es que sus clientes la quieran menos.** Quien compra poco de un producto suele comprar la marca que encuentra, que es la grande. Quien compra mucho prueba varias. Así, los compradores de una chica también compran otras.

**La diferencia grande está en cuántos la compran.** En detergentes de Egipto, la marca mayor llegaba al 80 % de los hogares, que la compraban 12.5 veces. Una chica llegaba al 12 %, que la compraba 3 veces.

La fórmula dice cuántas veces **se espera** según el tamaño. Sirve de vara: se mira si una marca está por encima o por debajo de lo normal.

## Un ejemplo resuelto
Son datos inventados. En un rubro, $w_0=2$. La marca A llega al 50 % de los hogares y la B, al 20 %.
:::anota
$$w_A=\frac{2}{\n{1}{1-0.50}}=4\qquad w_B=\frac2{\n{2}{1-0.20}}=2.5$$
1 abajo | la grande
2 abajo | la chica
:::
Por cada 100 hogares, A vende $50\cdot4=200$ y B, $20\cdot2.5=50$. **A vende cuatro veces más.** Tiene 2.5 veces los compradores y cada uno compra 1.6 veces más.

**Si los clientes de B la compran 2.4 veces,** B está donde le toca. Un programa de fidelidad que promete llevarla a 4 ofrece algo que las marcas de su tamaño no tienen.

## Problemas
### Frecuencia esperada
En un rubro $w_0=3$. Una marca llega al 40 % de los hogares. ¿Cuántas veces se espera que la compre cada uno?
:::respuesta 5
Correcto.
:::
:::si 7.5
Dividiste entre 0.4. Se divide entre la parte que **no** la compra.
:::
:::si 1.8
Multiplicaste por 0.6. Así las marcas grandes tendrían menos frecuencia.
:::
:::pista
$1-0.40=0.60$.
:::
:::solución
$$\frac3{0.60}=5$$
:::
### Marca que se sale de la regla
Una marca llega al 10 % de los hogares y se compra el triple de lo esperado. ¿Qué es lo primero que se averigua?
:::opciones
- Quiénes la compran, dónde y en qué tamaño :: Correcto. Puede venderse en una sola zona o en envases chicos. En el estudio de Egipto, la marca que se salía era fuerte en zonas rurales, con envases pequeños.
- Cómo copiar su programa de fidelidad :: No se sabe todavía si lo tiene.
- Nada, es un error de los datos :: Puede serlo, pero estas excepciones suelen tener una explicación.
:::
:::pista
¿Qué pasa con la frecuencia si el envase trae la mitad?
:::
:::solución
La primera. Si se vende en una sola región, su penetración se calcula ahí, y muchas veces deja de ser una excepción.
:::

## Cuándo no vale
- **El periodo es otro.** En una semana casi nadie repite. En un año, casi todos compraron de todo. Se comparan marcas en el mismo periodo.
- **La marca es de un solo grupo:** un producto para bebés, o de una sola ciudad. Se calcula dentro de ese grupo.
- **Suscripciones.** Con un solo banco o una sola línea no se repite compra. Ahí se mira la [[retencion-clientes|retención]].
- **La encuesta pregunta por el año pasado.** La gente recuerda las marcas grandes y olvida las chicas: [[recuerdo|período de recuerdo]].
- **La regla describe, no explica.** No prueba que subir la penetración cause más frecuencia.

## En R
```r
w <- function(b, w0) w0 / (1 - b)
b <- c(A = .5, B = .2); rbind(veces = w(b, 2), ventas_por_100 = 100 * b * w(b, 2))     # 4 2.5 y 200 50
w(.4, 3)                                                                            # 5
```

## Para el informe
:::anota
"La marca llega al {1:20 % de los hogares}, que la compran 2.4 veces al año. {2:Es lo usual para una marca de su tamaño} (2.5). La distancia con la líder {3:está en el número de compradores}."
1 arriba | la penetración
2 abajo | comparada con lo esperado
3 abajo | dónde está la oportunidad
:::

## Dónde leerlo
- <a href="https://openresearch.lsbu.ac.uk/download/8801b951d88def3e425b53f8b8b3d99ba52dc3a1d7b6ddc6c1b08a8b829d80ca/813244/BOPIMRaccepted.pdf" target="_blank" rel="noreferrer">Estudio en un mercado emergente, London South Bank University</a>, abierto y en inglés. La fórmula y las tablas de detergentes y quesos de Egipto.
