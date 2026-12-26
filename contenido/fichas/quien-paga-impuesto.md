---
en: tax incidence, pass-through
simbolos: ["o", "d"]
alias: [incidencia de un impuesto, traslado a precios, pass-through, rebaja del IGV, impuesto al consumidor, quién asume el impuesto]
preguntas: ["Si bajan el IGV, ¿bajan los precios?", "¿Quién paga de verdad un impuesto?"]
respuesta: "Lo paga más quien menos puede cambiar de opción, sin importar a quién se lo cobren. Francia bajó mucho el de los restaurantes y los precios casi no cambiaron."
formula: |
  $$\text{parte del comprador}=\frac{\n{1}{o}}{\n{1}{o}+\n{2}{d}}$$
  1 arriba | cuánto reacciona quien vende
  2 abajo | cuánto reacciona quien compra
  lee | la parte que asume el comprador es la reacción del vendedor, entre la suma de las dos reacciones.
figura: quien-paga-impuesto
confunde:
  - [elasticidad-precio, "**\"El impuesto se le cobra a la empresa, así que lo paga la empresa.\"** Es falso. Quien entrega el dinero a la SUNAT no siempre es quien termina con menos."]
---
## La idea
En julio de 2009 Francia bajó el impuesto de los restaurantes de 19.6 a 5.5 %. Si todo hubiera llegado al cliente, comer costaría **casi 12 % menos.** Los precios bajaron 1.4 % ese mes y 2 % después de dos años y medio.

¿Dónde quedó el resto?

| Quién ganó | Parte |
|---|--:|
| Dueños | 41 % |
| Empleados | 25 % |
| Clientes | 19 % |
| Proveedores | 16 % |

Suman 101 por el redondeo.

**La regla:** la carga cae sobre quien no puede irse. Si la gente compra igual aunque suba, paga la gente. Si se va a otro producto, paga quien vende.

**Y no es simétrico.** En Europa, entre 1996 y 2015, cuando el IVA subió, pasó a los precios un 55 % en promedio. Cuando bajó, 13 %.

En Loreto el Estado devolvía el IGV a comerciantes para abaratar los productos. En 2016 fueron 96.9 millones de soles a 368 comerciantes, y la propia SUNAT dijo que no había señales de que los precios bajaran.

## Un ejemplo resuelto
Un impuesto de 10 soles por saco. Si el precio sube 1 %, los productores ofrecen 1.5 % más y la gente compra 0.5 % menos. Cifras inventadas.
:::anota
$$\frac{\n{1}{1.5}}{1.5+\n{2}{0.5}}=\n{3}{0.75}$$
1 arriba | quien vende tiene otras opciones
2 abajo | quien compra lo necesita
3 abajo | parte del comprador
:::
El precio sube **7.50 soles** y el productor recibe 2.50 menos. Da igual si el impuesto se cobra en la fábrica o en la caja.

## Problemas
### Reparto de un impuesto
Un impuesto es de 20 soles. La reacción de quien vende es 1 y la de quien compra, 3. ¿Cuántos soles asume el comprador?
:::respuesta 5
Correcto.
:::
:::si 15
Es lo que asume el vendedor.
:::
:::si 10
A medias solo si reaccionan igual.
:::
:::pista
¿Qué parte es $1/(1+3)$?
:::
:::solución
$20\cdot1/4=5$.
:::
### Rebaja que llega
Un impuesto baja 14 puntos y un almuerzo cuesta 119 soles con el 19 % incluido. Si todo pasara al cliente, ¿cuánto costaría?
:::respuesta 105
Correcto.
:::
:::si 102.34
Quitaste 14 % del precio final. El impuesto se calcula sobre el precio sin él.
:::
:::pista
¿Cuánto cuesta sin impuesto?
:::
:::solución
Sin impuesto cuesta 100. Con el nuevo, de 5 %, son 105.
:::
### Quitar el IGV a un medicamento
Se propone para bajar su precio. Lo vende una sola empresa. ¿Qué se espera?
:::opciones
- Que baje poco, si nadie obliga ni compite :: Correcto. Conviene seguir el precio y compararlo con otros medicamentos.
- Que baje 15 %, lo que pesa el impuesto :: Es el máximo posible, no lo que suele pasar.
- Que suba :: No hay razón para eso.
:::
:::pista
¿Quién decide el precio?
:::
:::solución
La primera. Una compra pública grande o un competidor suelen mover más el precio.
:::

## Cuándo no vale
- **La fórmula supone competencia.** Con un solo vendedor el reparto es otro, y hay que medirlo.
- **En una ciudad de frontera.** La gente cruza a comprar, y su reacción es mucho mayor.
- **Con el tiempo cambia.** En los primeros meses casi nadie ajusta. Después sí.

## Para el informe
:::anota
"Un año después de la rebaja, {1:los precios bajaron 2 % frente a productos parecidos; habrían bajado 12 % si todo pasara al cliente}. {2:Llegó la sexta parte}."
1 arriba | lo ocurrido y lo posible
2 abajo | la conclusión, en una fracción
:::

## Dónde leerlo
- Benzarti y Carloni, <a href="https://cepr.org/voxeu/columns/assessing-incidence-value-added-taxes" target="_blank" rel="noreferrer">Assessing the incidence of value-added taxes</a>, en inglés.
- La República, <a href="https://larepublica.pe/economia/1237531-exoneraciones-tributarias-amazonia-benefician-e-incentivan-ilicitos" target="_blank" rel="noreferrer">exoneraciones en la Amazonía</a>, 2018.
