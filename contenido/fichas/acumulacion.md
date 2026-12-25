---
en: bunching
simbolos: ["B", "n_c", "n_0"]
alias: [acumulación en un corte, agrupamiento en un umbral, exceso de casos, bunching, excess mass, notch, kink, masa excedente]
preguntas: ["¿Por qué hay tantas empresas con justo 10 trabajadores?", "¿Cómo sé si una regla cambió el comportamiento?"]
respuesta: "Mide cuántos casos de más hay junto a un corte. Si una regla premia quedar de un lado, ese exceso muestra cuántos se acomodaron por ella."
formula: |
  $$\n{1}{B}=\n{2}{n_c}-\n{3}{n_0}$$
  1 arriba | los casos de más
  2 abajo | los que hay en el corte
  3 arriba | los que habría sin la regla
  lee | el exceso son los casos que hay en el corte menos los que habría si la regla no existiera.
figura: acumulacion
confunde:
  - [rd, "**\"Si hay muchos casos en el corte, comparo los dos lados y tengo el efecto.\"** Es falso. Justo ahí la gente eligió su lado, y los dos ya no son iguales. En regresión discontinua un exceso es un problema. Aquí es el resultado que se busca."]
  - [normal, "Un salto en un histograma también puede venir de números redondos o de cómo se dibujaron las barras. Hay que descartarlo antes."]
---
## La idea
Una ley cobra menos impuestos a las empresas de hasta 10 trabajadores. En el registro hay 160 empresas con 10 trabajadores y solo 45 con 11. Antes y después la cantidad baja de a poco.

Las que faltan en 11 y 12 no desaparecieron. Algunas **se quedaron en 10** para no pagar más. Ese exceso se llama **acumulación en un corte** (*bunching*), y dice cuántas empresas cambiaron por la regla sin preguntarle a ninguna.

Lo difícil es saber **cuántas habría sin la ley**. Se dibuja una curva suave con las barras que están lejos del corte y se la prolonga hasta él. Esa curva es el contrafactual.

## Un ejemplo resuelto
Empresas según su tamaño. Datos inventados.

| Trabajadores | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
|---|---|---|---|---|---|---|---|
| Hay | 130 | 120 | 110 | **160** | **45** | **65** | 70 |
| Habría sin la ley | 130 | 120 | 110 | 100 | 90 | 80 | 70 |
| Diferencia | 0 | 0 | 0 | 60 | -45 | -15 | 0 |

:::anota
$$\n{1}{160}-\n{2}{100}=\n{3}{60}$$
1 arriba | las que hay con 10
2 abajo | según la curva suave
3 arriba | se quedaron en 10 por la ley
:::
El exceso debe salir de algún lado. A la derecha faltan $45+15=60$, la misma cantidad. Que las dos cuentas coincidan da confianza en la curva.

En proporción, hay $60/100=0.6$ veces más empresas de lo esperado en el corte.

## Problemas
### Exceso en el corte
Un subsidio llega a hogares con ingreso declarado de hasta 1000 soles. En el tramo que termina en 1000 hay 84 hogares, y la curva suave espera 60. ¿Cuántos hogares hay de más?
:::respuesta 24
Correcto.
:::
:::si 84
Esos son todos los del tramo. Sesenta estarían ahí de todas formas.
:::
:::si 1.4
Ese es el cociente entre lo que hay y lo esperado.
:::
:::pista
Los que hay menos los que habría.
:::
:::solución
$84-60=24$ hogares.
:::
### Números redondos
En una encuesta sobre ingresos hay muchas respuestas de exactamente 1000 soles. A nadie le conviene decir 1000. ¿Qué explica el exceso?
:::opciones
- La gente redondea al responder :: Correcto. Para separarlo se mira cuánto exceso hay en 900, 1100 o 2000, donde ninguna regla cambia nada.
- Una regla que no conocemos :: Es posible, pero antes se descarta lo más simple.
- Un error de la muestra :: El azar no elige siempre el mismo número redondo.
:::
:::pista
¿Pasa lo mismo en 2000?
:::
:::solución
La primera. Si en el corte de una regla hay más exceso que en otros números redondos, esa diferencia sí puede deberse a ella.
:::
### Uso para medir el efecto del subsidio
Con esos hogares acumulados bajo 1000 soles, alguien compara a los que están justo debajo con los que están justo encima para medir el efecto del subsidio en el gasto. ¿Es válido?
:::opciones
- No, porque parte de los que están debajo eligió estar ahí :: Correcto. Quien supo acomodar su declaración es distinto de quien no.
- Sí, porque los dos tienen casi el mismo ingreso :: Tienen casi el mismo ingreso declarado, que es justo lo que cambiaron.
- Sí, si hay suficientes hogares :: Más hogares no corrigen que se hayan acomodado.
:::
:::pista
¿Quién decidió de qué lado quedó cada hogar?
:::
:::solución
La primera. Es la razón por la que se cuenta a los casos de cada lado antes de usar [[rd|regresión discontinua]].
:::

## Cuándo no vale
- **La curva suave es un supuesto.** Depende de cuántas barras se dejan fuera y de la forma que se elija. Se prueba con varias.
- **Si en el mismo corte empieza otra regla,** el exceso es la respuesta a las dos.
- **No dice qué hicieron.** Una empresa puede haber dejado de contratar o haber declarado menos trabajadores. Son dos problemas muy distintos.
- **Un exceso chico no prueba que la regla no importe.** Muchos no la conocen o no pueden acomodarse.

## En R
```r
tam <- 7:13; hay <- c(130, 120, 110, 160, 45, 65, 70)
lejos <- !(tam %in% 10:12)                       # se dejan fuera las barras cercanas al corte
curva <- predict(lm(hay ~ tam, subset = lejos), data.frame(tam = tam))
round(hay - curva)                               # 0 0 0 60 -45 -15 0
```

## Para el informe
:::anota
"Hay 60 empresas más de lo esperado con 10 trabajadores y {1:60 menos entre 11 y 12}. {2:No se puede saber con estos datos si dejaron de contratar o declararon menos}."
1 arriba | de dónde salió el exceso
2 abajo | lo que el método no ve
:::

## Dónde leerlo
- Kleven, 2016, <a href="https://eml.berkeley.edu/~saez/course/kleven_annualreview.pdf" target="_blank" rel="noreferrer">Bunching</a>, *Annual Review of Economics*, en inglés. Repasa el método, sus supuestos y sus usos en impuestos, pensiones y precios.
