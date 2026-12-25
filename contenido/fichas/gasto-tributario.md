---
en: tax expenditure
simbolos: ["b", "t", "c"]
alias: [exoneraciones tributarias, beneficios tributarios, gasto tributario, exoneración del IGV, renuncia fiscal, recaudación perdida]
preguntas: ["¿Cuánto cuestan las exoneraciones?", "Si se quita una exoneración, ¿cuánto se recauda?"]
respuesta: "Es lo que el Estado deja de cobrar por un beneficio en los impuestos. Para 2026 se estimó en 26 350 millones de soles. Al quitarlo se recaudaría menos."
formula: |
  $$\text{recaudo}=\n{1}{b}\cdot\n{2}{t}\cdot\n{3}{c}$$
  1 abajo | ventas que hoy no pagan
  2 arriba | tasa del impuesto
  3 abajo | parte que de verdad se cobraría
  lee | lo que se recaudaría son las ventas exoneradas, por la tasa, por la parte que se lograría cobrar.
figura: gasto-tributario
confunde:
  - [quien-paga-impuesto, "**\"Sin impuesto, el producto baja 18 % para la gente.\"** Es falso en general. El vendedor puede quedarse con una parte. Hay que mirar los precios."]
---
## La idea
Una exoneración parece gratis porque nadie firma un cheque. **Es lo mismo que cobrar el impuesto y devolverlo como subsidio.** Por eso se llama gasto tributario, y conviene evaluarlo como cualquier programa: cuánto cuesta, a quién le llega y qué logra.

Para 2026 la SUNAT estimó **26 350 millones de soles**, 2.16 % de lo que produce el país. El más grande de los que lista es no cobrar IGV a productos agrícolas: 4645 millones.

**Quitarlas no trae todo eso.** El mismo informe calcula 19 700 millones a corto plazo. La gente compra menos, algunos evaden y los sistemas tardan. Tampoco conviene sumar beneficio por beneficio, porque se superponen.

**¿A quién le llega?** No cobrar IGV a los alimentos ayuda a los hogares pobres, que gastan ahí gran parte de su dinero. *En soles ayuda más a los ricos, que compran más.* Las dos cosas son ciertas a la vez.

## Un ejemplo resuelto
Un producto exonerado vende 1000 millones de soles al año. El IGV es 18 % y se calcula que se cobraría el 75 %. Cifras inventadas, salvo la tasa.
:::anota
$$\n{1}{1000}\cdot\n{2}{0.18}\cdot\n{3}{0.75}=135$$
1 abajo | millones que hoy no pagan
2 arriba | tasa
3 abajo | lo que no se cobra es evasión y menos compras
:::
**¿Y si se quita y se devuelve a los pobres?** Un hogar pobre gasta 200 soles al mes en ese producto y uno rico, 600. Hoy cada uno ahorra 36 y 108. Si se sabe cuántos hogares hay de cada tipo, se compara con repartir los 135 millones solo entre los pobres. Es la cuenta que falta en casi todo debate.

## Problemas
### Recaudación posible
Un sector exonerado vende 500 millones. La tasa es 18 % y se lograría cobrar 60 %. ¿Cuántos millones se recaudarían?
:::respuesta 54
Correcto.
:::
:::si 90
Es lo que se cobraría si todos pagaran.
:::
:::si 300
Olvidaste la tasa.
:::
:::pista
Ventas, por tasa, por parte que se cobra.
:::
:::solución
$500\cdot0.18\cdot0.60=54$.
:::
### Reparto de un ahorro
Un hogar pobre gasta 300 soles al mes en productos exonerados y uno rico, 900. Con una tasa de 18 %, ¿cuántos soles más ahorra el rico?
:::respuesta 108
Correcto.
:::
:::si 162
Es lo que ahorra el rico. Falta restar lo del pobre.
:::
:::si 600
Es la diferencia de gasto. Falta la tasa.
:::
:::pista
¿Cuánto ahorra cada uno?
:::
:::solución
$(900-300)\cdot0.18=108$.
:::
### Vencimiento de un beneficio
Una exoneración vence y piden prorrogarla. ¿Qué se pide antes de decidir?
:::opciones
- Qué logró, a quién llegó y qué más se haría con ese dinero :: Correcto. Es la misma vara que se usa con un programa.
- Cuántas empresas la usan :: Que la usen no dice que cambie algo.
- La opinión del sector que la recibe :: Cuenta, pero es parte interesada.
:::
:::pista
¿Qué se le pregunta a un programa de gasto?
:::
:::solución
La primera. El informe oficial estima cuánto cuesta. No dice si cada beneficio cumplió su objetivo.
:::

## Cuándo no vale
- **Si cambia la conducta.** La estimación oficial supone que todos siguen comprando y vendiendo igual.
- **Sumar beneficios.** Si se quitan dos a la vez, el efecto no es la suma.
- **Qué cuenta como beneficio.** Depende de qué se tome como impuesto normal. Entre países no se compara directo.

## Para el informe
:::anota
"La exoneración cuesta {1:hasta 180 millones al año; al eliminarla se recaudarían unos 135}. {2:De cada 10 soles de beneficio, 4 van al quinto más rico de los hogares}."
1 arriba | las dos cifras, sin confundirlas
2 abajo | a quién le llega
:::

## Dónde leerlo
- Ministerio de Economía y Finanzas y SUNAT, <a href="https://www.mef.gob.pe//contenidos/tributos/doc/Estimacion_Gastos_Tributarios_2026.pdf" target="_blank" rel="noreferrer">estimación de gastos tributarios para 2026</a>. Se leyó casi todo. El reparto entre hogares de esta ficha es inventado.
