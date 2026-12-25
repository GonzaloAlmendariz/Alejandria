---
en: food loss percentage, post-harvest loss
simbolos: []
alias: [pérdida después de la cosecha, poscosecha, merma, pérdida de alimentos, desperdicio, food loss, post-harvest loss]
preguntas: ["¿Cuánto se pierde entre la chacra y el mercado?", "¿Se suman las pérdidas de cada etapa?"]
respuesta: "Es la parte de la cosecha que no llega a venderse. Cada etapa pierde un porcentaje de lo que le llegó, así que los porcentajes no se suman."
formula: |
  $$L=1-(\n{1}{1-a})(\n{2}{1-b})(\n{3}{1-d})$$
  1 abajo | lo que pasa la primera etapa
  2 arriba | lo que pasa la segunda
  3 abajo | lo que pasa la tercera
  lee | la pérdida es uno menos lo que queda después de pasar todas las etapas.
figura: perdida-cosecha
confunde:
  - [corte-cosecha, "**\"Pierde 10 % en la chacra, 10 % en el almacén y 10 % en el camino: 30 %.\"** Es falso: el almacén pierde el 10 % de lo que le llega, que ya es menos. En la otra ficha se pesa lo cosechado. Aquí, lo que se va quedando."]
---
## La idea
Entre la chacra y el mercado, la papa se golpea, se pudre, se la come el ratón o se queda en el camión. **Cada etapa pierde una parte de lo que recibe,** y pasa el resto.

**Naciones Unidas lo sigue con un índice** que va de la producción hasta antes de la tienda. Su ejemplo empieza con 1000 toneladas:

| Etapa | Pierde | Quedan |
|---|--:|--:|
| Producción | 7.3 % | 927 |
| Transporte | 1.5 % | 913 |
| Almacén | 7.7 % | 843 |
| Mayorista | 0 % | 843 |
| Proceso | 3.5 % | 813 |

**La pérdida total es 18.7 %.** Sumando daría 20.0.

**Preguntar no basta.** La guía del indicador dice que las entrevistas cuestan menos y **subestiman.** Al agricultor le parece normal que se pierda algo, y no lo cuenta como pérdida. Lo que vendió más barato por golpeado tampoco lo dice.

**Medir** es seguir un lote sorteado: se pesa al llegar y al salir de cada etapa.

## Un ejemplo resuelto
Son datos inventados. Un lote de 2000 kilos de mango pierde 10 % en la cosecha, 20 % en el almacén y 5 % en el camino:

:::anota
$$1-\n{1}{0.90}\cdot\n{2}{0.80}\cdot\n{3}{0.95}=31.6\,\%$$
1 abajo | pasa la cosecha
2 arriba | pasa el almacén
3 abajo | pasa el camino
:::
Llegan 1368 kilos. **¿Dónde conviene invertir?** En el almacén se pierden 360 kilos, en la cosecha 200 y en el camino 72.

**Bajar el almacén de 20 a 10 %** deja 1539 kilos: 171 más. Con el precio de venta se sabe si paga las cajas nuevas.

**Kilos y soles son distintos.** Si el 30 % de lo que llega está golpeado y se vende a mitad de precio, se pierde otro 15 % del valor.

## Problemas
### Pérdida en dos etapas
Se pierde 20 % en el almacén y después 10 % en el transporte. ¿Cuál es la pérdida total?
:::respuesta 28
Correcto.
:::
:::si 30
Sumaste. El transporte pierde el 10 % de lo que salió del almacén.
:::
:::si 72
Eso es lo que llega.
:::
:::pista
$1-0.8\cdot0.9$.
:::
:::solución
$$1-0.72=28\,\%$$
:::
### Kilos que llegan
Salen 5000 kilos de la chacra. Pierden 8 % en el camino y 5 % en el mercado mayorista. ¿Cuántos kilos quedan?
:::respuesta 4370
Correcto.
:::
:::si 4350
Restaste 13 % de una vez.
:::
:::si 630
Esos son los que se pierden.
:::
:::pista
$5000\cdot0.92\cdot0.95$.
:::
:::solución
$$5000\cdot0.92\cdot0.95=4370$$
:::
### Pérdida declarada
Los productores dicen que pierden el 4 % en el almacén. En 30 lotes pesados se midió 13 %. ¿Qué se usa?
:::opciones
- Lo medido, y se dice qué cuenta como pérdida para el productor :: Correcto. Quizás no cuenta lo que da a los animales o vende barato.
- El promedio de los dos :: Uno mide y el otro no recuerda. A medio camino no hay ninguna verdad.
- Lo declarado, porque son más :: Muchas respuestas con el mismo olvido siguen olvidando.
:::
:::pista
¿Cuál de los dos vio el peso?
:::
:::solución
La primera. Si los 30 lotes se sortearon, sirven también para corregir lo declarado en los demás.
:::

## Cuándo no vale
- **Tienda y casa.** Lo que se bota ahí se llama desperdicio y se mide aparte.
- **Lo que cambia de uso.** Si se da de comer a los animales, algunos lo cuentan como pérdida y otros no. Se fija antes.
- **Un año malo.** Una lluvia cambia todo. Hacen falta varias campañas.

## En R
```r
pierde <- c(0.10, 0.20, 0.05)
100 * (1 - prod(1 - pierde))                                   # 31.6
2000 * cumprod(1 - pierde)                                     # 1800 1440 1368
round(100 * (1 - prod(1 - c(7.3, 1.5, 7.7, 0, 3.5) / 100)), 1) # 18.7
```

## Para el informe
:::anota
"De cada 100 kilos cosechados {1:llegan 68 al mercado}. {2:El almacén explica más de la mitad de la pérdida}. {3:Se pesaron 30 lotes sorteados, de la chacra al mercado}."
1 arriba | el total
2 abajo | dónde actuar
3 abajo | cómo se supo
:::

## Dónde leerlo
- <a href="https://unstats.un.org/sdgs/metadata/files/Metadata-12-03-01A.pdf" target="_blank" rel="noreferrer">Naciones Unidas, índice de pérdida de alimentos</a>, abierto, en inglés. La cadena de etapas, el índice y los límites de las entrevistas.
