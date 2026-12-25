---
en: inventory record accuracy, cycle counting
simbolos: []
alias: [exactitud de inventario, conteo cíclico, inventario físico, diferencias de inventario, toma de inventario, almacén, cycle counting, inventory accuracy]
preguntas: ["¿Cómo mido si mi inventario está bien?", "¿Cada cuánto cuento los productos?"]
respuesta: "Es la parte de los productos cuyo registro coincide con lo que hay en el estante. Se mide contando una muestra. Sumar sobrantes con faltantes esconde los errores."
formula: |
  $$E=1-\frac{\n{1}{\sum|c_i-r_i|}}{\n{2}{\sum r_i}}$$
  1 arriba | lo que difiere, sin signo
  2 abajo | lo que dice el registro
  lee | la exactitud en unidades es uno menos la suma de las diferencias, sin importar el signo, entre el total registrado.
figura: exactitud-inventario
confunde:
  - [verificar-registros, "**\"Falta lo mismo que sobra, así que el inventario está bien.\"** Es falso: son dos errores que se tapan. En la otra ficha interesa el total, y ahí sí se compensan. Aquí interesa cada producto."]
---
## La idea
El sistema dice que hay 40 frascos. En el estante hay 12. Nadie lo sabe hasta que alguien los pide. **Un registro equivocado hace comprar de más o quedarse sin nada.**

**Es más común de lo que se cree.** Un estudio revisó cerca de 370 000 registros de 37 tiendas de una misma cadena. **El 65 % no coincidía** con lo que había.

**Dos maneras de medir:**

- **Por producto:** cuántos códigos coinciden, de los que se contaron. Es la más exigente.
- **Por unidades:** cuánto difiere en total, sin signo, frente a lo registrado.

Las dos se informan juntas. Un faltante de una unidad y uno de mil cuentan igual en la primera.

**Conteo cíclico.** En vez de cerrar el almacén una vez al año, se cuenta un poco cada día. Lo caro o lo que más se mueve se cuenta más seguido:

| Grupo | Qué productos | Se cuenta |
|:--|:--|:--|
| A | Pocos y de mucho valor | Cada mes |
| B | Intermedios | Cada tres meses |
| C | Muchos y baratos | Una vez al año |

**El conteo se hace a ciegas:** quien cuenta no ve lo que dice el sistema. Si lo ve, tiende a confirmarlo.

## Un ejemplo resuelto
Son datos inventados. Un almacén registra 100 unidades de cada uno de cuatro productos. Se cuentan:

| Producto | Registro | Conteo | Diferencia |
|:--|--:|--:|--:|
| Guantes | 100 | 90 | −10 |
| Gasas | 100 | 112 | +12 |
| Jeringas | 100 | 98 | −2 |
| Alcohol | 100 | 100 | 0 |

La suma con signo da **cero**. Parece perfecto. Sin signo:
:::anota
$$1-\frac{\n{1}{10+12+2}}{\n{2}{400}}=94\,\%$$
1 arriba | 24 unidades fuera de lugar
2 abajo | todo lo registrado
:::
**Por unidades, 94 %. Por producto, solo uno de cuatro coincide: 25 %.** Las tres cifras son del mismo almacén.

**Con una muestra.** De 3000 códigos se sortean 200 y coinciden 170. La exactitud por producto se estima en 85 %, con un margen de unos 5 puntos.

## Problemas
### Exactitud por unidades
El sistema registra 50, 80 y 120 unidades de tres productos. Se cuentan 45, 88 y 117. ¿Cuál es la exactitud por unidades, en porcentaje?
:::respuesta 93.6 0.1
Correcto.
:::
:::si 100
Sumaste con signo: $-5+8-3$ da cero. Los errores siguen ahí.
:::
:::si 0
Esa es la exactitud por producto: ninguno coincide.
:::
:::pista
$1-\frac{5+8+3}{250}$.
:::
:::solución
$$1-\frac{16}{250}=93.6\,\%$$
:::
### Conteos en un año
Un almacén tiene 80 códigos A, que se cuentan cada mes; 120 B, cada tres meses, y 200 C, una vez al año. ¿Cuántos conteos se hacen en el año?
:::respuesta 1640
Correcto. Son unos 7 por día de trabajo.
:::
:::si 400
Esos son los códigos. Muchos se cuentan más de una vez.
:::
:::si 4800
Contaste los 400 cada mes.
:::
:::pista
$80\cdot12+120\cdot4+200$.
:::
:::solución
$$960+480+200=1640$$
:::
### Una hoja con la cantidad escrita
Para el inventario se entrega una hoja con el código, el producto y la cantidad que dice el sistema. Coincide el 99 %. ¿Se confía en ese número?
:::opciones
- No: quien contaba veía la respuesta. Se repite una parte a ciegas :: Correcto. Si a ciegas coincide mucho menos, el 99 % no valía.
- Sí, porque se contó todo :: Contarlo todo no ayuda si se copió la cifra.
- Sí, si firmaron la hoja :: La firma dice quién contó, y no cómo.
:::
:::pista
¿Qué haría alguien cansado al ver "40" en la hoja?
:::
:::solución
La primera. La hoja para contar lleva el código, el lugar y un espacio vacío.
:::

## Cuándo no vale
- **El almacén se mueve mientras se cuenta.** Lo que entró o salió hoy parece error. Se cuenta con el movimiento detenido, o se anota la hora.
- **Encontrar solo lo registrado.** Si se parte de la lista, no aparece lo que está en el estante y no en el sistema. Se hace también al revés: del estante a la lista.
- **Unidades distintas.** Una caja de 100 anotada como 1 da un error enorme que es de digitación.
- **Corregir sin buscar la causa.** El error vuelve al mes siguiente.

## En R
```r
registro <- c(100, 100, 100, 100); conteo <- c(90, 112, 98, 100)
c(neto = sum(conteo - registro), unidades = 100 * (1 - sum(abs(conteo - registro)) / sum(registro)),
  productos = 100 * mean(conteo == registro))                                        # 0 94 25
100 * (1 - sum(abs(c(45, 88, 117) - c(50, 80, 120))) / 250)                          # 93.6
c(80 * 12 + 120 * 4 + 200, round(196 * sqrt(0.85 * 0.15 / 200 * (1 - 200 / 3000)), 1))      # 1640 4.8
```

## Para el informe
:::anota
"Se contaron a ciegas {1:200 códigos sorteados de 3000}. {2:Coincide el 85 % (margen de 5 puntos)}. {3:En unidades, la diferencia sin signo es 6 % de lo registrado}."
1 arriba | la muestra y cómo se contó
2 abajo | por producto
3 abajo | por unidades, sin compensar
:::

## Dónde leerlo
- <a href="https://ideas.repec.org/a/inm/ormnsc/v54y2008i4p627-641.html" target="_blank" rel="noreferrer">DeHoratius y Raman, registros de inventario equivocados</a>, resumen abierto. El estudio de las 37 tiendas.
- <a href="https://www.brasi.org/wp-content/uploads/2023/10/Inventory-Accuracy-%E2%80%93-the-Cycle-Counting-Process.pdf" target="_blank" rel="noreferrer">Una guía de conteo cíclico</a>, abierta. Las dos medidas y cada cuánto se cuenta cada grupo.
