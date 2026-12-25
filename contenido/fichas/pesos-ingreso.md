---
en: distributional weights
simbolos: ["M", "Y", "e"]
alias: [pesos distributivos, distributional weights, ponderación por ingreso, equidad en costo-beneficio, utilidad marginal del ingreso]
preguntas: ["¿Vale lo mismo un sol para un pobre que para un rico?", "¿Cómo incluyo la equidad en un costo-beneficio?"]
respuesta: "Es un número que multiplica lo que gana cada grupo según su ingreso, para que un sol de una familia pobre cuente más que uno de una familia rica."
formula: |
  $$\text{peso}=\left(\frac{\n{1}{M}}{\n{2}{Y}}\right)^{\n{3}{e}}$$
  1 arriba | ingreso de referencia, como la mediana
  2 abajo | ingreso del grupo
  3 arriba | cuánta importancia se da a la diferencia
  lee | el peso es el ingreso de referencia entre el del grupo, elevado a la importancia que se da a la diferencia.
figura: pesos-ingreso
confunde:
  - [costo-beneficio, "**\"Sin pesos, la suma es neutral.\"** Es falso. Sumar soles sin más es darle peso 1 a todos. También es una decisión, solo que no se dice."]
  - [peso, "Ese dice a cuántas personas representa un encuestado. Este, cuánto cuenta lo que gana cada grupo."]
---
## La idea
Un proyecto le da 100 soles a una familia que vive con 600 al mes. Otro le da 100 a una que vive con 6000. En un costo-beneficio común valen igual. **Para la primera familia, esos 100 soles cambian más cosas.**

Los pesos lo ponen en números. $M$ es un ingreso de referencia, $Y$ el del grupo y $e$ dice cuánto importa la diferencia:

| Familia con | $e=0$ | $e=1$ | $e=1.3$ |
|:--|--:|--:|--:|
| La mitad de la referencia | 1 | 2 | 2.46 |
| La referencia | 1 | 1 | 1 |
| El doble | 1 | 0.5 | 0.41 |

Con $e=0$ todos pesan igual. El Tesoro del Reino Unido recomienda 1.3, a partir de encuestas sobre bienestar e ingreso.

## Un ejemplo resuelto
Datos inventados. El ingreso de referencia es 1200 soles. Un grupo vive con 600. Con $e=1.3$:
:::anota
$$\left(\frac{\n{1}{1200}}{\n{2}{600}}\right)^{\n{3}{1.3}}=2.46$$
1 arriba | la referencia
2 abajo | ingreso del grupo
3 arriba | la importancia elegida
:::
Cada sol que gane ese grupo cuenta como 2.46.

**Se muestran los dos resultados.** Un proyecto da 100 000 soles a ese grupo y les cuesta 150 000 a familias del ingreso de referencia. Sin pesos pierde 50 000. Con pesos gana 96 000. Quien decide tiene que ver que la respuesta depende de esto.

## Problemas
### Peso de un grupo
El ingreso de referencia es 1000 soles y el del grupo, 250. Con $e=1$, ¿cuál es su peso?
:::respuesta 4
Correcto.
:::
:::si 0.25
Dividiste al revés. Quien gana menos pesa más.
:::
:::si 1
Ese es el peso con $e=0$.
:::
:::pista
Referencia entre ingreso del grupo.
:::
:::solución
$1000/250=4$.
:::
### Suma con pesos
Un proyecto da 100 mil soles a un grupo con peso 2 y le cuesta 150 mil a otro con peso 0.5. ¿Cuántos miles de soles es el resultado con pesos?
:::respuesta 125
Correcto.
:::
:::si -50
Es la suma sin pesos.
:::
:::si 50
Aplicaste el peso a lo que se gana, pero no a lo que cuesta.
:::
:::pista
Cada monto por el peso de su grupo.
:::
:::solución
$100\cdot2-150\cdot0.5=125$.
:::
### Presentación al cliente
Con pesos el proyecto conviene y sin ellos no. ¿Qué se entrega?
:::opciones
- Los dos resultados y quién gana y quién paga :: Correcto. Cuánto importa la equidad lo decide quien responde por el proyecto.
- Solo el que conviene, porque la equidad importa :: Esconde que la conclusión depende de una elección.
- Solo el que no lleva pesos, porque es objetivo :: Ese también elige: les da el mismo peso a todos.
:::
:::pista
¿A quién le toca decidir cuánto importa la diferencia?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si no se sabe el ingreso de quienes ganan,** se pondera a ciegas. Primero hay que saber a quién llega: [[focalizar-o-todos]].
- **Si los valores ya incluyen la equidad,** como un [[valor-tiempo|valor del tiempo]] igual para todos, ponderar otra vez la cuenta dos veces.
- **Con ingresos muy bajos el peso se dispara.** Conviene usar grupos y no familias una por una.

## Para el informe
:::anota
"Sin ponderar, el proyecto pierde 50 000 soles. {1:Ponderado por ingreso, gana 96 000}. {2:La diferencia viene de que beneficia a familias con la mitad del ingreso de referencia}."
1 arriba | los dos, uno al lado del otro
2 abajo | por qué cambian
:::

## Dónde leerlo
- Departamento de Transporte del Reino Unido, <a href="https://assets.publishing.service.gov.uk/media/67178d6ae319b91ef09e3812/dft-audit-distributional-weight-analysis-review-dft-technical-paper.pdf" target="_blank" rel="noreferrer">revisión de los pesos distributivos</a>, en inglés. La fórmula, el valor de 1.3 y las dudas sobre su uso.
