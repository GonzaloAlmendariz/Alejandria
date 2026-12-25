---
en: filter questions, motivated underreporting
simbolos: []
alias: [pregunta filtro, filtros, saltos del cuestionario, pregunta de paso, filter question, skip pattern, motivated misreporting, motivated underreporting]
preguntas: ["¿Pregunto primero todos los sí o no, o voy de uno en uno?", "¿Por qué salen menos sí al final de una lista?"]
respuesta: "Un filtro decide si vienen más preguntas. Si vienen enseguida, la gente aprende a decir que no. Por eso primero van todos los filtros juntos."
formula: |
  $$\text{callados}=1-\frac{\n{1}{\text{sí, de uno en uno}}}{\n{2}{\text{sí, todos juntos}}}$$
  1 arriba | cada sí trae sus preguntas enseguida
  2 abajo | las preguntas vienen después
  lee | uno menos los que dijeron sí de uno en uno, divididos entre los que dijeron sí con los filtros juntos.
figura: preguntas-filtro
confunde:
  - [duracion-cuestionario, "**\"Da lo mismo preguntar de uno en uno, si las preguntas son iguales.\"** Es falso: cada sí enseña que decir que sí alarga la entrevista. En la otra ficha la gente contesta peor porque se cansa. Aquí contesta que no porque aprendió cómo se acorta."]
---
## La idea
"¿Compró un pantalón en el último mes?" Sí. ¿Cuánto costó? ¿Dónde? ¿Para quién? "¿Compró una camisa?" A la cuarta prenda, la persona ya entendió: **si dice que no, se acaba antes.**

Hay dos maneras de armar la lista:

| De uno en uno | Todos juntos |
|:--|:--|
| ¿Pantalón? Sí | ¿Pantalón? Sí |
| ¿Cuánto? ¿Dónde? | ¿Camisa? Sí |
| ¿Camisa? **No** | ¿Zapatos? No |
| ¿Zapatos? **No** | Del pantalón: ¿cuánto? ¿Dónde? |
| | De la camisa: ¿cuánto? ¿Dónde? |

**Se comprobó con registros.** En Alemania, 1200 personas contestaron por teléfono, y el formato se sorteó. Para el empleo se pudo comparar con el archivo oficial:

| | De uno en uno | Todos juntos |
|:--|--:|--:|
| Dijeron sí, ropa | 48.4 % | **59.8 %** |
| Dijeron sí, todos los temas | 37.9 % | **42.4 %** |
| Empleo: coincide con el registro | 75.8 % | **79.4 %** |
| Empleo: dijo no, y era sí | 13.2 % | **9.8 %** |

**Juntos salen más sí, y son más correctos.** No pasó en todo: en las preguntas de ingresos la diferencia fue de un punto.

**Tiene un costo.** Al volver al pantalón diez minutos después, la persona ya cambió de tema. En entrevistas en Estados Unidos, a la mayoría le resultó más fácil recordar de uno en uno.

## Un ejemplo resuelto
Son datos inventados. A la mitad de la gente, por sorteo, se le preguntó de uno en uno y el 48 % compró ropa. A la otra mitad, todos los filtros juntos, y fue el 60 %:
:::anota
$$1-\frac{48}{\n{1}{60}}=0.20$$
1 abajo | se toma como el valor más cercano al real
:::
**Uno de cada cinco compradores se calló.** Si se calcula el gasto en ropa con el primer formato, faltan también sus soles.

## Problemas
### Parte que se calló
De uno en uno dijo que sí el 27 %. Con los filtros juntos, el 36 %. Si el segundo es el correcto, ¿qué porcentaje de los que debían decir sí se calló?
:::respuesta 25 %
Correcto.
:::
:::si 9
Son los puntos de diferencia. Se divide entre los que debían decir sí.
:::
:::si 33
Dividiste entre los que sí dijeron. Se divide entre todos los que debían hacerlo.
:::
:::pista
Faltan 9 de 36.
:::
:::solución
$$1-\frac{27}{36}=0.25$$
:::
### Una lista de ocho gastos
Cada "sí" abre cinco preguntas. ¿Cómo se arma el módulo?
:::opciones
- Los ocho sí o no primero, y después las preguntas de cada sí :: Correcto. Cuando la persona descubre que hay más preguntas, ya dijo lo que compró.
- Cada gasto con sus cinco preguntas, para que no pierda el hilo :: No pierde el hilo, y aprende a decir que no.
- Solo los tres gastos más grandes :: Evita el problema y deja sin medir los demás.
:::
:::pista
¿Cuándo descubre la persona cuánto cuesta un sí?
:::
:::solución
La primera.
:::
### La segunda ronda
En un panel se pregunta lo mismo cada tres meses, con los filtros juntos. En la tercera ronda bajan los sí. ¿Qué se sospecha?
:::opciones
- Que la gente ya sabe lo que viene después de un sí :: Correcto. Juntar los filtros protege la primera vez. Se compara con gente que entra por primera vez.
- Que compra menos :: Puede ser. Para saberlo hace falta gente nueva en la misma ronda.
- Que los filtros juntos no sirven :: Sirvieron en la primera.
:::
:::pista
¿Qué sabe ahora que no sabía antes?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Solo hay un filtro.** No hay nada que aprender.
- **Recordar es lo difícil.** Con hechos lejanos, dejar el tema y volver hace perder detalles. Se prueba en el piloto.
- **El encuestador también aprende.** Con filtros juntos o no, puede marcar "no" para terminar. Se compara a cada encuestador con el resto. Ve [[modo|modo y encuestador]].
- **La gente dice que sí por cortesía.** Entonces más sí no son mejores. Hace falta un registro para saberlo.

## En R
```r
callados <- function(de_uno, juntos) 1 - de_uno / juntos
c(callados(48, 60), callados(27, 36))       # 0.20 0.25
round(100 * callados(48.4, 59.8))           # 19, en la ropa del estudio de Alemania
```

## Para el informe
:::anota
"Los ocho tipos de gasto se preguntaron {1:todos juntos, antes de pedir montos}. {2:El hogar declaró 3.1 tipos en promedio}. {3:En el piloto, de uno en uno, declaraba 2.6}."
1 arriba | el orden de las preguntas
2 abajo | cuántos sí hubo
3 abajo | la prueba de que importa
:::

## Dónde leerlo
- <a href="https://stepheckman.com/uploads/Eckman_etal_Filters_Mechanism.pdf" target="_blank" rel="noreferrer">Eckman y otros (2014)</a>, abierto y en inglés. El experimento de Alemania y la comparación con registros.
- <a href="https://census.gov/content/dam/Census/library/working-papers/2017/adrm/rsm2017-01.pdf" target="_blank" rel="noreferrer">Un estudio cualitativo de la Oficina del Censo (2017)</a>, abierto y en inglés. Lo que la gente dice de los dos formatos.
