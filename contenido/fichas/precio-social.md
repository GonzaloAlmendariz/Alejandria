---
en: shadow prices, social prices
simbolos: ["p", "f"]
alias: [precios sociales, precio sombra, shadow price, factor de corrección, evaluación social, evaluación privada, mano de obra no calificada, precio social de la divisa]
preguntas: ["¿Qué es un precio social?", "¿Por qué se corrige el costo de la mano de obra en un proyecto público?"]
respuesta: "Es lo que un recurso le cuesta a la sociedad, que puede ser distinto de lo que se paga. Se obtiene con un factor sobre el precio de mercado."
formula: |
  $$\text{costo social}=\n{1}{p}\cdot\n{2}{f}$$
  1 arriba | lo que se paga
  2 abajo | factor de corrección, según el recurso
  lee | el costo social es lo que se paga, multiplicado por el factor de corrección.
figura: precio-social
confunde:
  - [costo-beneficio, "**\"El costo social es el presupuesto de la obra.\"** Es falso. El presupuesto incluye impuestos, que el Estado recibe de vuelta, y sueldos de personas que quizá no tendrían otro trabajo."]
  - [valor-presente, "Ese compara años distintos. El factor de corrección compara lo que se paga con lo que cuesta de verdad."]
---
## La idea
El presupuesto dice cuánto dinero sale. **La evaluación social pregunta a qué se renuncia.** No siempre es lo mismo:

- **Impuestos.** Quien compra cemento paga IGV. Ese dinero pasa del proyecto al Estado y no se consume ningún recurso.
- **Trabajo.** Si la persona contratada iba a estar sin empleo o ganando poco, la sociedad renuncia a menos que su sueldo.
- **Dólares.** Un equipo importado usa divisas, que valen algo más de lo que dice el tipo de cambio.

El Ministerio de Economía del Perú publica los factores. Para la mano de obra:

| | Lima | Resto de la costa | Sierra | Selva |
|:--|--:|--:|--:|--:|
| Calificada | 0.85 | 0.80 | 0.79 | 0.82 |
| Semicalificada | 0.80 | 0.65 | 0.60 | 0.61 |
| No calificada | 0.80 | 0.62 | 0.42 | 0.50 |

Para las divisas el factor es 1.08. Lo que se compra en el país con IGV se divide entre 1.18.

En la cuenta, $p$ es lo que se paga y $f$, el factor.

## Un ejemplo resuelto
Una obra en la sierra paga 500 000 soles en mano de obra no calificada:
:::anota
$$\n{1}{500\,000}\cdot\n{2}{0.42}=\n{3}{210\,000}$$
1 arriba | lo que dice la planilla
2 abajo | no calificada, sierra
3 arriba | lo que cuesta a la sociedad
:::
**A las personas se les paga completo.** El factor se usa solo para decidir si el proyecto conviene. Quiere decir que contratar ahí le cuesta menos al país, y eso favorece a la obra que da trabajo donde falta.

El informe lleva las dos cuentas: con precios de mercado, para saber cuánto dinero hace falta; con precios sociales, para saber si vale la pena.

## Problemas
### Costo social de una obra
En la selva, una obra gasta 200 000 soles en mano de obra no calificada, con factor 0.50, y 118 000 en materiales nacionales con IGV. ¿Cuántos soles es el costo social?
:::respuesta 200000
Correcto: 100 000 de trabajo y 100 000 de materiales.
:::
:::si 318000
Es lo que se paga.
:::
:::si 218000
Corregiste el trabajo. Falta quitar el IGV a los materiales.
:::
:::pista
El IGV se quita dividiendo entre 1.18.
:::
:::solución
$200\,000\cdot0.50+118\,000/1.18=200\,000$.
:::
### Equipo importado
Un equipo cuesta 10 000 dólares. El tipo de cambio es 3.70 y el factor de la divisa, 1.08. Sin contar otros gastos, ¿cuál es su costo social en soles?
:::respuesta 39960
Correcto.
:::
:::si 37000
Es el costo al tipo de cambio de mercado.
:::
:::si 10800
Falta pasar a soles.
:::
:::pista
Dólares, por tipo de cambio, por factor.
:::
:::solución
$10\,000\cdot3.70\cdot1.08=39\,960$.
:::
### Lectura del factor
El factor de la mano de obra no calificada en la sierra es 0.42. ¿Qué quiere decir?
:::opciones
- Que por cada sol de sueldo el país renuncia a unos 42 céntimos de otra producción :: Correcto. Una parte de esas personas estaría sin trabajo o produciendo menos.
- Que se puede pagar 42 % del sueldo :: El factor no toca los sueldos. Es para la evaluación.
- Que el trabajo de la sierra vale menos que el de Lima :: Mide qué oportunidades hay, no cuánto vale una persona.
:::
:::pista
¿Qué estaría haciendo esa persona sin la obra?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Para pedir presupuesto.** El dinero que hace falta es el de mercado.
- **Si en la zona hay pleno empleo,** por ejemplo cerca de una mina grande, el factor general se queda corto.
- **Si los factores están desactualizados.** El ministerio los cambia: se cita el documento y la fecha.

## Para el informe
:::anota
"La obra cuesta 8.5 millones de soles {1:a precios de mercado} y 6.2 {2:a precios sociales}, {3:con los factores del Anexo 11}."
1 arriba | el dinero que hace falta
2 abajo | lo que decide si conviene
3 arriba | de dónde salen
:::

## Dónde leerlo
- MEF, <a href="https://www.mef.gob.pe/contenidos/inv_publica/anexos/anexo11_directiva001_2019EF6301.pdf" target="_blank" rel="noreferrer">Anexo 11: parámetros de evaluación social</a>. Los factores de esta ficha, leídos en diciembre de 2026.
- MEF, 2021, <a href="https://www.mef.gob.pe/contenidos/inv_publica/anexos/anexo2_RD006_2021EF6301.pdf" target="_blank" rel="noreferrer">Nota técnica para el uso de los precios sociales</a>. Explica cada precio y trae un caso de agua potable: de 8.46 millones a 6.24.
