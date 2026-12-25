---
en: what works, front-of-package warning labels
simbolos: ["s", "b"]
alias: [octógonos, sellos en alimentos, etiquetado de advertencia, alto en azúcar, warning labels, compensación]
preguntas: ["¿Los octógonos cambiaron lo que se compra?", "¿Qué parte de lo que se deja de comprar se reemplaza?"]
respuesta: "En Chile, con los sellos se compró un 24 % menos de calorías de productos con advertencia. Dos tercios se reemplazaron con productos sin sello."
formula: |
  $$\text{parte reemplazada}=\frac{\n{1}{s}}{\n{2}{b}}$$
  1 arriba | lo que sube en productos sin sello
  2 abajo | lo que baja en productos con sello
  lee | la parte reemplazada es lo que sube en productos sin sello, dividido entre lo que baja en productos con sello.
figura: politica-octogonos
confunde:
  - [derrames, "**\"Bajó 24 % la compra de productos con sello, así que se comen 24 % menos calorías.\"** Es falso. Falta sumar lo que se compró en su lugar."]
  - [series-interrumpidas, "Es el método: lo que pasó frente a lo que venía pasando."]
---
## La idea
En 2016, Chile puso sellos negros en los alimentos altos en azúcar, grasa, sal o calorías. También limitó su publicidad y los sacó de las escuelas. El Perú usa octógonos parecidos.

Un estudio siguió las compras de 2381 hogares chilenos, antes y después. Comparó cada mes con lo que se esperaba según la tendencia anterior:

| Calorías compradas por persona al día | Cambio |
|:--|--:|
| Productos con sello | −49.4 |
| Productos sin sello | +33.0 |
| **Total** | **−16.4** |

El total bajó 4 %. En azúcar bajó 10 %.

**Hay dos formas de quedarse sin sello.** Que la familia cambie de producto o que la empresa cambie la receta. En los dos casos el producto "sin sello" no es un producto distinto a la vista.

**No son solo los sellos.** Las tres medidas llegaron juntas y el estudio no las puede separar.

En la cuenta, $s$ es lo que sube en productos sin sello y $b$ lo que baja en los que lo llevan.

## Un ejemplo resuelto
Con las calorías del estudio:
:::anota
$$\frac{\n{1}{33.0}}{\n{2}{49.4}}=\n{3}{0.67}$$
1 arriba | suben sin sello
2 abajo | bajan con sello
3 arriba | dos tercios
:::
De cada 3 calorías que se dejaron de comprar con sello, 2 volvieron en otros productos.

**La tercera que no volvió es el resultado.** Un informe que solo dice "24 % menos" exagera, y uno que solo dice "4 % en total" esconde que las familias sí cambiaron de compra.

## Problemas
### Parte reemplazada
Las ventas de gaseosas con sello bajan 40 litros por persona al año y las de bebidas sin sello suben 30. ¿Qué por ciento se reemplazó?
:::respuesta 75
Correcto.
:::
:::si 25
Es lo que no se reemplazó.
:::
:::si 133.33
Dividiste al revés.
:::
:::pista
30 entre 40.
:::
:::solución
$100\cdot30/40=75$.
:::
### Cambio total
En una escuela, los refrigerios con sello bajan de 500 a 320 al día y los demás suben de 100 a 220. ¿En cuántos bajó el total?
:::respuesta 60
Correcto.
:::
:::si 180
Es solo la baja de los que tienen sello.
:::
:::si 300
Sumaste la subida. Hay que restarla.
:::
:::pista
Baja de unos menos subida de otros.
:::
:::solución
$180-120=60$.
:::
### Un indicador para la ley
¿Qué indicador muestra mejor si el etiquetado mejora la alimentación?
:::opciones
- Azúcar y sal de toda la compra, con sello y sin él :: Correcto. Incluye el reemplazo y los cambios de receta.
- Ventas de productos con sello :: Baja también si la empresa cambia la receta apenas lo suficiente.
- Cuántas personas reconocen el sello :: Es un paso previo. Reconocerlo no es dejar de comprar.
:::
:::pista
¿Dónde aparece lo que se compró en su lugar?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La compra no es todo lo que se come.** Falta lo que se come en la calle y lo que se vende a granel.
- **No hay un grupo sin sellos.** Si algo más cambió en esos meses, se mezcla con el efecto.
- **Es la primera etapa de la ley.** Después los límites fueron más estrictos.

## Para el informe
:::anota
"{1:Bajó 24 % la compra de calorías con sello} y {2:dos tercios se reemplazaron}. El total bajó {3:4 % en calorías y 10 % en azúcar}."
1 arriba | el cambio más visible
2 abajo | lo que volvió
3 arriba | el resultado
:::

## Dónde leerlo
- Taillie y otros, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8364623" target="_blank" rel="noreferrer">compras de alimentos después de la ley chilena de etiquetado</a>, en inglés, abierto.
