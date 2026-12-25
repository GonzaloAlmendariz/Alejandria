---
en: energy poverty, 2M and M/2 indicators
simbolos: []
alias: [pobreza energética, gasto en luz y gas, parte del ingreso en energía, energy poverty, 2M, M/2]
preguntas: ["¿Cuándo un hogar gasta demasiado en energía?", "¿Y el que gasta poco porque se aguanta?"]
respuesta: "Un hogar es pobre en energía si paga demasiado para su ingreso, o si gasta tan poco que se aguanta el frío o la oscuridad. Son dos medidas distintas."
formula: |
  $$\frac{\n{1}{g}}{\n{2}{y}}>2\,\n{3}{M}$$
  1 arriba | gasto en energía
  2 abajo | ingreso del hogar
  3 arriba | la parte que gasta el hogar del medio
  lee | paga demasiado si la parte del ingreso que va a energía es más del doble que la del hogar del medio.
figura: pobreza-energetica
confunde:
  - [niveles-electricidad, "**\"Todos tienen conexión: no hay pobreza energética.\"** Es falso: pueden tener el cable y no prender la terma. En la otra ficha se mide qué servicio llega. Aquí, si se puede pagar."]
---
## La idea
Dos familias con el mismo ingreso. Una paga 90 soles de luz y gas, y se queda sin dinero para la carne. La otra paga 20, cocina una vez al día y se baña con agua fría. **Las dos tienen un problema,** y una sola medida encuentra a una de las dos.

**Medida 1: gasta demasiado.** La parte del ingreso que va a energía es más del **doble** de la que gasta el hogar del medio.

**Medida 2: gasta muy poco.** Su gasto es menos de la **mitad** del gasto del hogar del medio. Se le llama pobreza energética escondida. En un registro de recibos parece un hogar ejemplar.

**Medida 3: se le pregunta.** ¿Puede mantener la casa abrigada?, ¿se atrasó en el recibo por falta de dinero?

En las encuestas europeas, las dos primeras se calculan ajustando el ingreso y el gasto por el tamaño del hogar.

**Cada una falla a su manera.** La primera incluye a un hogar rico que calienta su piscina. La segunda, a uno con paneles solares, o al que tiene la luz incluida en el alquiler. Por eso se miran juntas, y con el ingreso.

## Un ejemplo resuelto
Son datos inventados. El hogar del medio gasta 60 soles al mes, el 4 % de su ingreso:

| Hogar | Ingreso | Energía | Parte | ¿Más de 8 %? | ¿Menos de 30 soles? |
|---|--:|--:|--:|---|---|
| A | 900 | 90 | 10 % | Sí | No |
| B | 800 | 20 | 2.5 % | No | Sí |
| C | 2500 | 75 | 3 % | No | No |

:::anota
$$\frac{90}{900}=10\,\%>\n{1}{2\cdot4\,\%}\qquad20<\n{2}{\frac{60}{2}}$$
1 arriba | el doble del hogar del medio
2 abajo | la mitad de su gasto
:::
**A y B son pobres en energía, por razones contrarias.** A la primera le sirve un descuento. A la segunda también, y además no se le puede decir "consuma menos".

## Problemas
### Límite del gasto
El hogar del medio gasta 5 % de su ingreso en energía. Una familia gana 1200 soles. ¿Desde cuántos soles de gasto se considera demasiado?
:::respuesta 120
Correcto.
:::
:::si 60
Ese es el 5 %. El límite es el doble.
:::
:::si 10
Ese es el límite en porcentaje.
:::
:::pista
$1200\cdot0.10$.
:::
:::solución
$$1200\cdot2\cdot0.05=120$$
:::
### Hogares encontrados
De 500 hogares, 60 gastan demasiado y 85 gastan muy poco. Ninguno cumple las dos. ¿Qué porcentaje cumple alguna?
:::respuesta 29
Correcto.
:::
:::si 12
Falta el grupo que gasta muy poco.
:::
:::si 17
Falta el grupo que gasta demasiado.
:::
:::pista
$(60+85)/500$.
:::
:::solución
$$\frac{145}{500}=29\,\%$$
:::
### Sube la tarifa
Sube la luz para todos por igual. El porcentaje que gasta más del doble del hogar del medio no cambia. ¿Empeoró la situación?
:::opciones
- Puede haber empeorado mucho: el hogar del medio también paga más y el límite subió con él :: Correcto. Es una medida relativa. Hace falta otra con un límite fijo.
- No, porque el indicador es igual :: Compara a cada uno con el del medio, y el del medio también empeoró.
- No se puede saber nada de la tarifa :: El gasto promedio sí lo muestra.
:::
:::pista
¿Qué pasa con el límite cuando todos gastan más?
:::
:::solución
La primera. Se fija el límite del primer año y se mira cuántos lo pasan después.
:::

## Cuándo no vale
- **Leña y bosta.** No se pagan, y el gasto sale en cero. Se cuenta el tiempo de recogerlas.
- **Ingresos mal medidos.** Con un ingreso muy subestimado, cualquiera parece gastar demasiado. Muchos usan el gasto total del hogar.
- **Un solo mes.** En la sierra, junio y diciembre son muy distintos.

## En R
```r
h <- data.frame(ingreso = c(900, 800, 2500), energia = c(90, 20, 75))
100 * h$energia / h$ingreso                                    # 10.0 2.5 3.0
cbind(demasiado = h$energia / h$ingreso > 2 * 0.04, muy_poco = h$energia < 60 / 2)
```

## Para el informe
:::anota
"{1:El 12 % de los hogares gasta en energía más del doble que el hogar del medio, según su ingreso}. {2:Otro 17 % gasta menos de la mitad que ese hogar}. {3:En este segundo grupo, 6 de cada 10 dicen pasar frío}."
1 arriba | paga demasiado
2 abajo | se aguanta
3 abajo | la prueba de que no es ahorro
:::

## Dónde leerlo
- <a href="https://energy-poverty.ec.europa.eu/system/files/2024-10/epov_methodology_guidebook.pdf" target="_blank" rel="noreferrer">Observatorio europeo de la pobreza energética, guía de método</a>, abierto, en inglés. Las cuatro medidas y qué falla en cada una.
