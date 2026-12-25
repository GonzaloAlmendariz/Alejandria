---
en: time-driven activity-based costing
simbolos: ["G", "T", "m"]
alias: [costeo por actividades, ABC, activity-based costing, time-driven ABC, costo por actividad, costo de atender a un cliente, capacidad no usada]
preguntas: ["¿Cuánto me cuesta atender a cada cliente?", "¿Cuánto cuesta un trámite por dentro?", "¿Por qué pierdo con un cliente que compra mucho?"]
respuesta: "Se calcula cuánto cuesta un minuto del equipo y se multiplica por los minutos que pide cada tarea. Muestra qué clientes o trámites cuestan más de lo que parece."
formula: |
  $$\text{costo}=\frac{\n{1}{G}}{\n{2}{T}}\cdot\n{3}{m}$$
  1 arriba | lo que cuesta el equipo al mes
  2 abajo | minutos que puede trabajar
  3 arriba | minutos que pide la tarea
  lee | el costo es el gasto del equipo entre sus minutos disponibles, por los minutos de la tarea.
figura: costo-tiempo
confunde:
  - [costo-tramite, "Mide lo que gasta el ciudadano en un trámite. Aquí se mide lo que le cuesta a la oficina atenderlo."]
  - [carga-trabajo, "Dice cuántas personas hacen falta. Aquí se le pone precio a cada tarea."]
---
## La idea
Dos clientes compran lo mismo. Uno hace un pedido al mes. El otro hace diez, los cambia y llama para preguntar. **Las ventas los muestran iguales y el tiempo no.**

$G$ es lo que cuesta el equipo en un mes: sueldos, local y equipos. $T$ son los minutos que de verdad puede trabajar, sin contar descansos ni reuniones. Suele tomarse cerca de 80 % del horario. Dividir da el costo de un minuto. $m$ son los minutos de cada tarea, medidos con un reloj en unas cuantas.

**Se divide entre los minutos disponibles, no entre los usados.** Así el tiempo libre aparece aparte y no encarece cada tarea.

## Un ejemplo resuelto
Datos inventados. Un equipo de ventas cuesta 36 000 soles al mes y tiene 30 000 minutos. Cada minuto cuesta 1.20. Un pedido con cambios toma 40:
:::anota
$$\frac{\n{1}{36\,000}}{\n{2}{30\,000}}\cdot\n{3}{40}=48$$
1 arriba | sueldos y local
2 abajo | cuatro personas en un mes
3 arriba | medido con reloj
:::
Un pedido simple toma 5 minutos y cuesta 6 soles.

| Cliente | Margen al mes | Pedidos | Atenderlo cuesta | Queda |
|:--|--:|:--|--:|--:|
| Norte | 200 | 10 simples | 60 | 140 |
| Sur | 200 | 6 con cambios | 288 | -88 |

Con Sur se pierde. Antes de dejarlo se prueba otra cosa: un pedido mínimo o cobrar los cambios.

## Problemas
### Costo de un trámite
Una ventanilla cuesta 18 000 soles al mes y dispone de 15 000 minutos. Un trámite toma 25. ¿Cuántos soles cuesta?
:::respuesta 30
Correcto.
:::
:::si 1.2
Es el costo de un minuto. Falta multiplicar por los 25.
:::
:::si 720
Dividiste el gasto entre los minutos del trámite.
:::
:::pista
Primero, el costo de un minuto.
:::
:::solución
$18\,000/15\,000=1.20$, por 25 son 30.
:::
### Tiempo sin usar
Un equipo dispone de 20 000 minutos, a 1.50 soles cada uno. Este mes usó 16 000. ¿Cuántos soles costó el tiempo sin usar?
:::respuesta 6000
Correcto.
:::
:::si 24000
Es el costo del tiempo usado.
:::
:::pista
Quedaron 4000 minutos.
:::
:::solución
$4000\cdot1.50=6000$.
:::
### Mes con pocos trámites
Una oficina gasta lo mismo cada mes. Con 500 trámites informó 40 soles por trámite. Con 250, informó 80. ¿Trabajó peor?
:::opciones
- No se puede decir: repartió el mismo gasto entre menos trámites :: Correcto. Si cada uno tomó los mismos minutos, su costo no cambió. Creció el tiempo sin usar.
- Sí, cada trámite cuesta el doble :: El gasto es el mismo. Cambió entre cuántos se divide.
- No, trabajó mejor porque atendió a menos :: Atender a menos no es trabajar mejor.
:::
:::pista
¿Qué cambió: el gasto o la cantidad?
:::
:::solución
La primera. Se informan aparte el costo de cada trámite y el del tiempo sin usar.
:::

## Cuándo no vale
- **Si el trabajo no se puede medir en minutos,** como pensar un diseño, el número da una precisión falsa.
- **Si el equipo no se puede reducir,** ahorrar minutos no ahorra dinero hasta que se usen en otra cosa.
- **Los minutos envejecen.** Un sistema nuevo cambia todo y hay que volver a medir.

## Para el informe
:::anota
"Atender a Sur cuesta 288 soles al mes y {1:su compra deja 200}. {2:Con un pedido mínimo dejaría de perderse}."
1 arriba | margen, no ventas
2 abajo | qué se puede hacer
:::

## Dónde leerlo
- Kaplan y Anderson, <a href="https://hbswk.hbs.edu/item/rethinking-activity-based-costing" target="_blank" rel="noreferrer">Rethinking Activity-Based Costing</a>, en inglés. El método y un caso de servicio al cliente. Se leyó el resumen publicado por la escuela.
