---
en: indirect cost rate, overhead allocation
simbolos: ["I", "D"]
alias: [costos indirectos, gastos administrativos, overhead, gastos generales, tasa de costos indirectos, costo administrativo de una ONG]
preguntas: ["¿Cuánto cargo a un proyecto por la oficina y la administración?", "¿Es malo que una ONG gaste mucho en administración?"]
respuesta: "Son los gastos que sirven a todos los proyectos a la vez. Se reparten con una tasa: lo común entre lo que se gasta directamente en los proyectos."
formula: |
  $$\text{tasa}=\frac{\n{1}{I}}{\n{2}{D}}$$
  1 arriba | gastos comunes del año
  2 abajo | gasto directo de todos los proyectos
  lee | la tasa es el gasto común entre el gasto directo.
figura: costos-indirectos
confunde:
  - [costo-encargo, "Suma todo lo que cuesta un encargo. Aquí se decide qué parte de la oficina y la contabilidad le toca."]
---
## La idea
Una organización paga a su contadora, la oficina y los programas de computadora. **Ningún proyecto los pide, y ninguno funciona sin ellos.** Si nadie los incluye en su presupuesto, la organización pierde dinero con cada proyecto que gana.

$I$ son los gastos comunes de un año y $D$, lo gastado directamente en proyectos. Con la tasa se calcula cuánto debe aportar cada uno.

**No hay una tasa normal.** Bridgespan revisó veinte organizaciones sin fines de lucro reconocidas en Estados Unidos. Iban de 21 % a 89 %, con la mitad por encima de 40 %. Un laboratorio necesita más que un comedor. Muchos donantes pagan solo 15 %.

## Un ejemplo resuelto
Datos inventados. Una organización gasta al año 500 mil soles en proyectos y 150 mil en lo común:
:::anota
$$\frac{\n{1}{150}}{\n{2}{500}}=0.30$$
1 arriba | oficina, contabilidad, dirección
2 abajo | lo gastado en los proyectos
:::
A un proyecto de 100 mil le tocan 30 mil. Su costo completo es 130 mil.

Si el donante reconoce 15 %, faltan 15 mil. Alguien los pone: otro proyecto, una reserva o el equipo con horas sin pagar.

## Problemas
### Parte de un proyecto
Los proyectos gastan 800 mil soles al año y lo común, 200 mil. ¿Cuántos miles le tocan a un proyecto con 60 mil de gasto directo?
:::respuesta 15
Correcto.
:::
:::si 12
Dividiste entre el total de un millón. La tasa se aplica a lo directo, así que se calcula sobre lo directo.
:::
:::pista
La tasa es 200 entre 800.
:::
:::solución
$60\cdot200/800=15$.
:::
### Tope sobre el total
Un donante da 220 mil soles y acepta que hasta 10 % de ese total sea para gastos comunes. ¿Cuántos miles quedan, como mínimo, para gasto directo?
:::respuesta 198
Correcto.
:::
:::si 200
Tomaste 10 % del gasto directo. Aquí el tope es sobre el total.
:::
:::pista
Calcula 10 % de 220.
:::
:::solución
$220-22=198$. Leer sobre qué se aplica el porcentaje cambia el presupuesto.
:::
### Solo 5 % en administración
Una organización anuncia que gasta 5 % en administración. Otra gasta 25 %. ¿Cuál aprovecha mejor una donación?
:::opciones
- No se sabe con ese dato :: Correcto. Falta saber qué logra cada una con lo que recibe.
- La de 5 % :: Puede gastar poco en controles y lograr poco. O puede llamar "proyecto" a lo que la otra llama "administración".
- La de 25 % :: Tampoco se sabe. Puede tener una oficina cara.
:::
:::pista
¿Qué dice ese porcentaje sobre los resultados?
:::
:::solución
La primera. Se compara lo que logra cada sol: [[costo-efectividad|costo-efectividad]].
:::

## Cuándo no vale
- **Si un proyecto usa mucho más lo común,** una tasa pareja lo subsidia. Conviene cargarle lo que ocupa: [[costo-tiempo|costo por minuto de trabajo]].
- **Si el contrato define qué es indirecto,** vale su definición, aunque la contabilidad use otra.
- **Dos tasas no se comparan** si cada organización clasifica a su manera.

## Para el informe
:::anota
"El presupuesto incluye 30 mil soles de gastos comunes, {1:30 % del gasto directo}. {2:Cubren contabilidad, oficina y sistemas}."
1 arriba | la tasa y su base
2 abajo | en qué se usan
:::

## Dónde leerlo
- Eckhart-Queenan, Etzel y Prasad (2016), <a href="https://ssir.org/up_for_debate/article/pay_what_it_takes_philanthropy" target="_blank" rel="noreferrer">Pay-What-It-Takes Philanthropy</a>, en inglés. El estudio de las veinte organizaciones.
