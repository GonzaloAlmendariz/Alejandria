---
en: willingness to pay, Gabor-Granger, Van Westendorp
simbolos: [x, "q(x)", k]
alias: [disposición a pagar, precio, sensibilidad al precio, gabor-granger, van westendorp, curva de demanda, willingness to pay, tarifa]
preguntas: ["¿Cuánto cobro por el servicio?", "¿Cuánto pagaría la gente?", "¿Puedo creer lo que dicen que pagarían?"]
respuesta: "Es el precio más alto que una persona pagaría. Con las respuestas de muchas se dibuja cuántas comprarían a cada precio y se compara cuánto quedaría."
formula: |
  $$G(x)=N\,\n{1}{q(x)}\,(\n{2}{x}-\n{3}{k})$$
  1 abajo | qué parte compraría a ese precio
  2 arriba | el precio
  3 abajo | lo que cuesta cada unidad
  lee | la gente que hay, por la parte que compraría, por lo que queda de cada venta.
figura: disposicion-pagar
confunde:
  - [conjunto, "**\"El 60 % dijo que pagaría 20 soles, así que el 60 % pagará.\"** Es falso. Decir que sí en una encuesta no cuesta nada. El análisis conjunto también mide cuánto vale algo, sin preguntar el precio de frente: lo mezcla con otras características."]
---
## La idea
Hay tres maneras de preguntar por un precio:

- **Lista de precios** (Gabor-Granger). "¿Lo compraría a 20 soles?". Si dice que sí, se prueba uno mayor. Si dice que no, uno menor. Da una curva de demanda.
- **Cuatro preguntas** (Van Westendorp). Desde qué precio le parece caro, demasiado caro, barato, y tan barato que dudaría de la calidad. Da un rango aceptable y no dice cuántos comprarían.
- **Elecciones entre paquetes:** el [[conjunto|análisis conjunto]].

**La curva de demanda** dice qué parte compraría a cada precio o más caro. Baja siempre. Con ella se busca el precio que deja más dinero, que **no es** el que más gente acepta ni el más alto.

**Lo que se dice y lo que se paga.** Una revisión de 77 estudios comparó las dos cosas con las mismas mercancías. En promedio, la gente dijo que pagaría **21 % más** de lo que pagó. Preguntar de frente se acercó más que los métodos indirectos.

## Un ejemplo resuelto
Son datos inventados. Se pregunta por un curso a 1000 interesados. Atender a cada alumno cuesta 8 soles.

| Precio | Lo tomaría | Ingreso | Queda |
|--:|--:|--:|--:|
| 10 | 80 % | 8 000 | 1 600 |
| 20 | 60 % | 12 000 | 7 200 |
| 30 | 35 % | 10 500 | **7 700** |
| 40 | 15 % | 6 000 | 4 800 |

:::anota
$$\n{1}{1000\cdot0.35}\,(\n{2}{30-8})=\n{3}{7700}$$
1 abajo | 350 alumnos
2 arriba | lo que deja cada uno
3 abajo | más que a 20 soles
:::
Mirando solo el ingreso elegirías 20. Al descontar el costo gana 30, por poco. Con esa diferencia tan chica, también cuenta que a 20 soles estudian 250 personas más.

**Con el ajuste del 21 %,** quien dijo 30 pagaría cerca de $30/1.21=24.8$.

## Problemas
### Ganancia a un precio
Hay 500 interesados. A 25 soles compraría el 40 %, y cada unidad cuesta 10. ¿Cuánto queda?
:::respuesta 3000 soles
Correcto.
:::
:::si 5000
Ese es el ingreso. Falta descontar lo que cuesta cada unidad.
:::
:::si 7500
Contaste a los 500. A ese precio compra el 40 %.
:::
:::pista
¿Cuántos compran y cuánto queda de cada uno?
:::
:::solución
$$500\cdot0.40\cdot(25-10)=200\cdot15=3000$$
:::
### Tarifa de un servicio público
Un municipio quiere fijar la tarifa de un taller. La encuesta dice que 30 soles deja más dinero que 15. ¿Qué agregas antes de recomendar?
:::opciones
- Quiénes dejarían de ir a 30 soles :: Correcto. Si son los hogares más pobres, la tarifa trabaja contra el objetivo del taller.
- Nada, 30 es el mejor precio :: Es el que más recauda. Falta saber si recaudar es lo que se busca.
- Una encuesta con más gente :: Un margen más fino no responde quién se queda fuera.
:::
:::pista
¿Para qué existe el taller?
:::
:::solución
La primera. Se separa la curva por nivel de ingreso.
:::

## Cuándo no vale
- **La gente dice más de lo que paga.** Si se puede, se vende de verdad a precios distintos en pocos lugares, sorteados.
- **El primer precio que se menciona arrastra a los demás.** El orden se sortea.
- **Con algo que nadie conoce,** la respuesta no significa mucho. Primero se muestra.
- **La curva es de hoy.** Cambia si aparece un competidor o si baja el ingreso.
- **El 21 % es un promedio** de muchos productos. En productos especiales fue mayor.

## En R
```r
x <- c(10, 20, 30, 40); q <- c(.80, .60, .35, .15)
rbind(ingreso = 1000 * q * x, queda = 1000 * q * (x - 8))
x[which.max(q * x)]; x[which.max(q * (x - 8))]       # 20 y 30
round(30 / 1.21, 1)                                  # 24.8
```

## Para el informe
:::anota
"{1:Entre 20 y 30 soles queda un monto parecido}, y a 20 se inscribirían 250 personas más. {2:Estas cifras son lo que la gente dijo que haría}; en otros estudios pagó menos."
1 arriba | un rango, no un precio exacto
2 abajo | la diferencia entre decir y pagar
:::

## Dónde leerlo
- <a href="https://link.springer.com/article/10.1007/s11747-019-00666-6" target="_blank" rel="noreferrer">Schmidt y Bijmolt (2020)</a>, abierto y en inglés. La revisión de 77 estudios sobre lo que se dice y lo que se paga.
- <a href="https://en.wikipedia.org/wiki/Van_Westendorp%27s_Price_Sensitivity_Meter" target="_blank" rel="noreferrer">Wikipedia, Van Westendorp</a>, en inglés. Trae las cuatro preguntas y los puntos donde se cruzan sus curvas.
