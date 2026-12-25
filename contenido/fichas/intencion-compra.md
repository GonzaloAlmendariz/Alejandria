---
en: purchase intention, sales forecast
simbolos: ["pₖ", "cₖ"]
alias: [intención de compra, intención de uso, pronóstico de ventas con encuesta, prueba de concepto, purchase intention, concept test, top two box]
preguntas: ["El 60 % dice que lo compraría, ¿cuántos lo comprarán?", "¿Cómo convierto la intención en ventas?", "¿Sumo los que dicen seguro y probablemente?"]
respuesta: "Es lo que la gente dice que hará. Para pronosticar se corrige con lo que ya se vio: qué parte de quienes dijeron cada cosa lo hizo de verdad."
formula: |
  $$\text{compra}=\sum_k\n{1}{p_k}\,\n{2}{c_k}$$
  1 abajo | parte que dio la respuesta $k$
  2 arriba | de los que dijeron eso, cuántos compraron antes
  lee | cada respuesta, por la parte de esas personas que cumple.
figura: intencion-compra
confunde:
  - [disposicion-pagar, "**\"El 60 % dijo que lo compraría, así que se venderá al 60 %.\"** Es falso. Muchos que dicen sí no compran, y algunos que dicen no, sí. En la otra ficha se corrige el precio que la gente dice. Aquí, la decisión."]
---
## La idea
"¿Compraría este producto en los próximos seis meses?" Seguro que sí, probablemente sí, quizás, probablemente no, seguro que no.

**El error usual es sumar las dos primeras** y llamarlo demanda. Ese número sirve para comparar dos versiones del producto, no para saber cuánto producir.

**Hace falta una tabla de cumplimiento.** Se vuelve a llamar a los encuestados de un estudio parecido y se anota cuántos compraron, según lo que habían dicho. Con esa tabla se corrige el estudio nuevo.

**Dos cosas que sorprenden:**
- Entre los que dijeron que no, algunos compran. Como suelen ser muchos, suman.
- Preguntar ya cambia algo: quien contesta sobre un producto lo recuerda más.

**¿Sirve la intención?** Con autos y servicios inalámbricos que ya se vendían, usar intenciones corregidas bajó el error del pronóstico cerca de un tercio frente a prolongar las ventas pasadas.

## Un ejemplo resuelto
Son datos inventados. Una clínica pregunta por un seguro dental nuevo. De un seguro anterior sabe cuántos cumplieron.

| Respuesta | Ahora | Cumplió antes | Aporta |
|:--|--:|--:|--:|
| Seguro que sí | 20 % | 50 % | 10 % |
| Probablemente | 30 % | 20 % | 6 % |
| Otra | 50 % | 4 % | 2 % |

:::anota
$$\n{1}{0.20\cdot0.50}+0.30\cdot0.20+\n{2}{0.50\cdot0.04}=0.18$$
1 arriba | de los decididos, la mitad
2 abajo | los que dijeron no también suman
:::
**Se espera que compre el 18 %, no el 50 %.** Si se atiende a 10 000 personas, son 1800 seguros y no 5000.

## Problemas
### Compradores esperados
El 25 % dice que seguro, el 35 % que probablemente y el 40 % otra cosa. Antes cumplieron el 60 %, el 20 % y el 5 %. ¿Qué porcentaje comprará?
:::respuesta 24
Correcto.
:::
:::si 60
Sumaste los dos primeros grupos, como si todos cumplieran.
:::
:::si 22
Faltan los del último grupo: el 5 % de ellos también compra.
:::
:::si 15
Eso es solo lo que aportan los decididos.
:::
:::pista
$0.25\cdot0.60=0.15$.
:::
:::solución
$$0.15+0.35\cdot0.20+0.40\cdot0.05=0.15+0.07+0.02=0.24$$
:::
### Producto sin antecedentes
Una empresa lanza algo que nunca ha vendido y no tiene tabla de cumplimiento. ¿Qué conviene?
:::opciones
- Usar la intención solo para comparar versiones, y estimar ventas con una prueba en pocas tiendas :: Correcto. En la prueba se ven compras de verdad, y de paso sale la tabla.
- Usar la tabla de otro rubro cualquiera :: Lo que la gente cumple cambia mucho entre un auto y una galleta.
- Tomar el porcentaje de "seguro que sí" :: Es una costumbre, no un dato. Puede quedar corto o largo.
:::
:::pista
¿Qué da una prueba en tiendas que la encuesta no puede dar?
:::
:::solución
La primera. Si no hay prueba posible, se dan dos cifras, una prudente y una optimista, y se dice de dónde salen.
:::

## Cuándo no vale
- **La tabla es de otro tiempo.** Con una crisis o un competidor nuevo, la gente cumple menos.
- **La muestra solo tiene interesados.** Los que siguen la página de la marca dicen que sí más que el resto.
- **La pregunta no dice precio ni dónde se vende.** Se contesta por la idea y no por la compra.
- **Se espera que todos se enteren.** La encuesta les contó del producto. En la calle, una parte nunca lo verá: se multiplica por el [[conocimiento-marca|conocimiento]] esperado.
- **Los números chicos.** Si la tabla salió de 80 personas, el pronóstico tiene un margen ancho. Se informa.

## En R
```r
dice   <- c(seguro = .20, probable = .30, otra = .50)
cumple <- c(.50, .20, .04)
c(total = sum(dice * cumple), suma_de_arriba = sum(dice[1:2]))        # 0.18 0.50
```

## Para el informe
:::anota
"El 50 % declara que compraría el seguro. {1:Con el cumplimiento observado en 2024}, se espera que lo haga cerca del {2:18 %}. La cifra supone {3:que toda la población lo conoce}."
1 arriba | de dónde sale la corrección
2 abajo | el pronóstico
3 abajo | un supuesto optimista, dicho
:::

## Dónde leerlo
- <a href="https://mpra.ub.uni-muenchen.de/81689/1/MPRA_paper_81689.pdf" target="_blank" rel="noreferrer">Armstrong, Morwitz y Kumar</a>, abierto y en inglés. Compara maneras de corregir la intención con ventas de autos y servicios.
