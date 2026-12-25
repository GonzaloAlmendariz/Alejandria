---
en: plot area and crop yield measurement
simbolos: [r, q, a]
alias: [rendimiento, rendimiento por hectárea, área de la parcela, medir la chacra, GPS, corte de cosecha, producción agrícola, crop cut, yield, land area]
preguntas: ["¿Puedo confiar en las hectáreas que declara el agricultor?", "¿Cómo mido el rendimiento de un cultivo?"]
respuesta: "El rendimiento es lo cosechado por hectárea. Si la superficie declarada está mal, el rendimiento también, y en las parcelas chicas se declara más de lo que hay."
formula: |
  $$r=\frac{\n{1}{q}}{\n{2}{a}}$$
  1 arriba | lo cosechado, en kilos
  2 abajo | la superficie, en hectáreas
  lee | el rendimiento es lo cosechado entre la superficie.
figura: medir-parcela
confunde:
  - [recuerdo, "**\"El promedio de hectáreas declaradas sale bien, así que se puede usar.\"** Es falso. Puede salir bien porque las chicas se exageran y las grandes se achican. Los errores se compensan en el promedio y arruinan la comparación. En la otra ficha falla la memoria; aquí, la medida."]
---
## La idea
Muchos agricultores no han medido su chacra. Dicen un número redondo, o el que heredaron en una medida local.

**El error no es parejo.** Un estudio comparó lo declarado con la medición por GPS en cuatro países de África. Pasado a hectáreas:

| Tamaño según GPS | Lo declarado, frente al GPS |
|:--|--:|
| Menos de 0.2 ha | +100 % |
| De 0.2 a 0.4 | +23.6 % |
| De 0.4 a 0.8 | +5.2 % |
| De 0.8 a 2 | -0.7 % |
| Más de 2 ha | -32.5 % |
| Todas juntas | -1.3 % |

**El total parece perfecto y cada fila está mal.** Es lo que pasa cuando dos errores contrarios se suman.

**Cómo medir.** Se camina el borde con un GPS. En una parcela muy chica, una sola medición puede desviarse más de 10 %, aunque el promedio de muchas salga bien. La cinta con brújula es el método de referencia, y toma casi cuatro veces más tiempo. Conviene preguntar igual lo que declara el agricultor, para cuando no se pueda ir.

**La cosecha** también se puede medir: se sortea un cuadrado dentro de la parcela, se cosecha y se pesa.

## Un ejemplo resuelto
Son datos inventados. Una agricultora cosechó 600 kilos. Dice que su parcela tiene media hectárea. El GPS marca 0.3.
:::anota
$$\frac{600}{\n{1}{0.5}}=1200\qquad\frac{600}{\n{2}{0.3}}=2000$$
1 abajo | con lo declarado
2 abajo | con lo medido
:::
**Rinde 2000 kilos por hectárea, y con lo declarado parecía 1200.** Si todas las parcelas chicas se exageran así, un informe diría que los pequeños productores rinden poco, y recomendaría cosas que no necesitan.

## Problemas
### Rendimiento con la medida del GPS
Un productor cosechó 900 kilos de quinua. Declara 0.6 hectáreas y el GPS mide 0.45. ¿Cuántos kilos por hectárea rinde?
:::respuesta 2000
Correcto.
:::
:::si 1500
Usaste la superficie declarada.
:::
:::si 405
Multiplicaste. El rendimiento divide entre la superficie.
:::
:::pista
Lo cosechado entre lo medido.
:::
:::solución
$$\frac{900}{0.45}=2000$$
:::
### Comparación entre chicos y grandes
Con hectáreas declaradas, los productores chicos y los grandes rinden igual. Según la tabla de la ficha, ¿qué pasaría al medir con GPS?
:::opciones
- Los chicos rendirían más que los grandes :: Correcto. Su superficie estaba exagerada y la de los grandes, achicada.
- Los grandes rendirían más :: Declaran menos tierra de la que tienen. Al medir, su rendimiento baja.
- Seguirían igual, porque el promedio de hectáreas casi no cambia :: No cambia el promedio de todos. Dentro de cada tamaño, sí.
:::
:::pista
Si la superficie sube, ¿el rendimiento sube o baja?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Esas cifras son de esos cuatro países.** En el Perú puede ser distinto, sobre todo donde hay títulos con la medida exacta. Lo que se traslada es la precaución.
- **Un cuadrado de cosecha tiene mucho azar** en una sola parcela. Sirve para el promedio de muchas. Se sortea dónde va: si se elige a ojo, cae en lo mejor.
- **Kilos de qué.** Papa con tierra, maíz en mazorca o desgranado, arroz húmedo o seco. Se fija una sola forma.
- **Varios cultivos juntos** en la misma parcela no se pueden dividir entre la superficie completa cada uno.
- **La parcela que se perdió** cuenta con cosecha cero. Si se omite, el rendimiento sale alto.

## En R
```r
rinde <- function(kilos, ha) kilos / ha
c(declarado = rinde(600, .5), medido = rinde(600, .3), problema = rinde(900, .45))   # 1200 2000 2000
# Dos errores que se compensan: el promedio de hectáreas queda igual
gps <- c(.1, 1.9); dice <- c(.2, 1.8)
rbind(promedio = c(mean(gps), mean(dice)), rendimiento_chica = 200 / c(gps[1], dice[1]))
```

## Para el informe
:::anota
"El rendimiento es de {1:2000 kilos de grano seco por hectárea}, con {2:la superficie medida por GPS}. En las parcelas que no se pudieron visitar (12 %) se usó la declarada."
1 arriba | de qué y cómo se pesó
2 abajo | de dónde sale la superficie
:::

## Dónde leerlo
- <a href="https://openknowledge.worldbank.org/bitstreams/b5bf8e27-75af-5223-9a58-55cf952096b1/download" target="_blank" rel="noreferrer">Carletto, Gourlay y Winters (2013), Banco Mundial</a>, abierto y en inglés. De ahí sale la tabla, que está en acres.
- <a href="https://ojs.ub.uni-konstanz.de/srm/article/view/6791/6502" target="_blank" rel="noreferrer">Tres pruebas de medición en Etiopía, Tanzania y Nigeria</a>, abierto y en inglés. Comparan lo declarado, el GPS y la cinta con brújula.
