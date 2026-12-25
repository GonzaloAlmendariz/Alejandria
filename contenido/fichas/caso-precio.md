---
en: worked case, price test
simbolos: []
alias: [caso resuelto de precio, prueba de precios, qué precio poner, precio que más gana, price test]
preguntas: ["¿Qué precio conviene poner?", "¿Me muestras una prueba de precios analizada completa?"]
respuesta: "Se prueban cuatro precios con 200 personas cada uno. El que más ingreso da no es el que más ganancia deja, y los dos mejores no se distinguen."
figura: caso-precio
confunde:
  - [disposicion-pagar, "Pregunta cuánto pagaría la gente. Aquí cada persona ve un solo precio y decide si compra."]
  - [mejor-punto, "Usa la misma idea de ajustar una curva. En un precio, además, hay que restar el costo."]
---
## La idea
**El pedido.** Una empresa venderá un curso y duda entre 20 y 35 soles. Atender a cada alumno le cuesta 10. Quiere el precio que más le convenga.

**Primero se aclara qué es "convenir".** Con un precio bajo compra más gente. Con uno alto, cada venta deja más. Hay tres respuestas posibles: más alumnos, más ingreso o más ganancia.

| Paso | Ficha |
|:--|:--|
| Sortear qué precio ve cada persona | [[sorteo]] |
| Contar cuántos compran a cada precio | [[tabla-cruzada]] |
| Calcular lo que deja cada persona que ve el precio | [[valor-esperado]] |
| Ver si la diferencia entre los mejores pasa el margen | [[dos-medias]] |
| Ajustar una recta para mirar entre los precios | [[elasticidad-precio]] |

## Un ejemplo resuelto
En una página web, 800 visitantes ven por sorteo uno de cuatro precios. Datos inventados:

| Precio, S/ | Vieron | Compraron | % | Ingreso por visita | Ganancia por visita |
|--:|--:|--:|--:|--:|--:|
| 20 | 200 | 120 | 60 | **12.0** | 6.0 |
| 25 | 200 | 96 | 48 | **12.0** | **7.2** |
| 30 | 200 | 72 | 36 | 10.8 | **7.2** |
| 35 | 200 | 40 | 20 | 7.0 | 5.0 |

**1. Ganancia por visita.** Es lo que deja cada venta por la parte que compra:
:::anota
$$\n{1}{(25-10)}\cdot\n{2}{0.48}=\n{3}{7.2}$$
1 arriba | deja cada venta
2 abajo | parte que compra
3 arriba | soles por cada visitante
:::

**2. Ingreso y ganancia no coinciden.** El ingreso es mayor con 20 o 25. La ganancia, con 25 o 30.

**3. Entre 25 y 30 hay un empate.** Y aunque una cifra fuera algo mayor, cada una tiene un error cercano a 0.6 soles. La muestra no distingue diferencias de menos de 1.7.

**4. La recta** entre los cuatro puntos pierde 2.6 puntos de compra por cada sol. Con ella, la ganancia es mayor cerca de 26.5 soles.

**5. La recomendación: 25.** Deja la misma ganancia que 30 y trae un tercio más de alumnos, que pueden volver o recomendar.

## Problemas
### Ganancia por visita
A 40 soles compra el 25 % de los visitantes. Cada venta cuesta 16. ¿Cuánto se gana, en promedio, por visitante?
:::respuesta 6 0 soles
Correcto.
:::
:::si 10
Ese es el ingreso. Falta restar el costo.
:::
:::si 24
Eso deja cada venta. Solo compra uno de cada cuatro.
:::
:::pista
$(40-16)\cdot0.25$.
:::
:::solución
$24\cdot0.25=6$ soles.
:::
### Compra necesaria para subir el precio
A 20 soles compra el 60 %, y cada venta cuesta 8. Se piensa subir a 26. ¿Qué porcentaje tiene que comprar, como mínimo, para ganar lo mismo?
:::respuesta 40 0 %
Correcto.
:::
:::si 46.2
Igualaste el ingreso. Se pide la ganancia, que resta el costo.
:::
:::si 7.2
Eso se gana hoy por visitante, en soles.
:::
:::pista
Hoy se gana $12\cdot0.60$ por visitante. Con 26, cada venta deja 18.
:::
:::solución
$7.2/18=0.40$. Puede irse un tercio de los compradores y se gana lo mismo.
:::
### Precio por semanas
En lugar de sortear, la empresa pone 20 soles en marzo y 30 en abril. En abril vende menos. ¿Qué falla?
:::opciones
- En abril cambió también el mes :: Correcto. Puede haber menos demanda por la fecha, y quien esperaba la rebaja ya compró.
- Nada, si las dos campañas fueron iguales :: No se puede saber si el público de los dos meses era igual.
- Que 30 es demasiado :: Es lo que se quiere averiguar.
:::
:::pista
¿Qué más es distinto entre marzo y abril?
:::
:::solución
Si no se puede sortear por persona, se alternan los precios por días sorteados: [[por-turnos]].
:::

## Cuándo no vale
- **Si las personas se enteran de que otros pagan menos,** se molestan y el resultado se contamina. Se prueba con descuentos o en zonas separadas.
- **Mide la primera compra.** No dice quién vuelve.
- **Si la competencia responde,** el resultado cambia.
- **Fuera de los precios probados** la recta inventa: a 43 soles diría que no compra nadie.
- **Preguntar "¿lo compraría a 25?" no es lo mismo.** La gente dice que sí más de lo que compra: [[intencion-compra]].

## En R
```r
p <- c(20, 25, 30, 35); q <- c(120, 96, 72, 40) / 200; costo <- 10
cbind(p, ingreso = p * q, ganancia = (p - costo) * q)
b <- coef(lm(q ~ p)); (costo - b[1] / b[2]) / 2          # 26.5, el mejor con la recta
(p - costo) * sqrt(q * (1 - q) / 200)                    # error de cada ganancia
```

## Para el informe
"Con 25 y con 30 soles la ganancia por visitante es la misma, 7.2 soles. Se recomienda 25, porque trae un tercio más de alumnos. La prueba se hizo con 800 visitantes sorteados."

## Dónde leerlo
La relación entre precio, costo y cuánto baja la compra está en [[elasticidad-precio]], con sus fuentes. Los datos de este caso son inventados.
