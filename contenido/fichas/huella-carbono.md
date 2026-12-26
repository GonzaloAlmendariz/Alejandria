---
en: carbon footprint, greenhouse gas inventory
simbolos: ["H", "a", "f"]
alias: [huella de carbono, inventario de emisiones, gases de efecto invernadero, alcance 1, alcance 2, alcance 3, factor de emisión, CO2 equivalente, carbon footprint, GHG Protocol]
preguntas: ["¿Cómo se calcula la huella de carbono de una empresa?", "¿Qué son los alcances 1, 2 y 3?"]
respuesta: "Suma lo que la organización usa por lo que emite cada unidad. Tiene tres alcances: lo que quema, la electricidad que compra y lo que emiten otros por ella."
formula: |
  $$H=\sum\n{1}{a}\cdot\n{2}{f}$$
  1 arriba | cuánto se usó: litros, kilovatios hora, kilómetros
  2 abajo | kilos de CO₂ por cada unidad
  lee | la huella es la suma de cada cantidad usada por su factor de emisión.
figura: huella-carbono
confunde:
  - [indicadores, "**\"Bajó la huella: contaminamos menos.\"** Es falso si solo se vendió menos, se contrató afuera o cambió el factor. Se da también por persona o por unidad producida."]
---
## La idea
Un cliente pide su huella de carbono. No se mide con un aparato en la chimenea. **Se cuenta lo que usó y se multiplica por un factor.** El factor viene en tablas oficiales: tantos kilos de dióxido de carbono por litro de diésel.

Se reparte en tres grupos, que se llaman **alcances:**

- **Alcance 1.** Lo que la organización quema: sus camionetas, su caldera.
- **Alcance 2.** La electricidad que compra.
- **Alcance 3.** Lo que emiten otros por ella: vuelos, proveedores, transporte contratado, uso de lo que vende.

El alcance 3 suele ser el mayor y el que menos se cuenta. Lo que para una empresa es alcance 3, para otra es alcance 1 o 2. Por eso las huellas de varias empresas **no se suman.**

## Un ejemplo resuelto
Una consultora inventada de 30 personas, en un año. Los factores están redondeados para el ejemplo.

| | Cantidad | Factor, en kg | Toneladas |
|:--|--:|--:|--:|
| Camionetas propias | 5000 litros | 2.5 | 12.5 |
| Electricidad | 20 000 kWh | 0.2 | 4 |
| Vuelos | 60 000 km | 0.15 | 9 |

:::anota
$$\n{1}{12.5}+\n{2}{4}+\n{3}{9}=25.5\text{ toneladas}$$
1 arriba | alcance 1
2 abajo | alcance 2
3 arriba | alcance 3
:::
**Cambiar los focos toca 4 de 25.5 toneladas.** La oficina se ve, pero el campo y los viajes son el 84 %.

## Problemas
### Toneladas de una flota
Una flota quema 8000 litros al año. Cada litro emite 2.5 kilos. ¿Cuántas toneladas son?
:::respuesta 20
Correcto.
:::
:::si 20000
Están en kilos. Una tonelada son 1000 kilos.
:::
:::pista
Multiplica y pasa a toneladas.
:::
:::solución
$8000\cdot2.5/1000=20$ toneladas.
:::
### Huella por persona
Una empresa emitió 300 toneladas con 60 trabajadores. Al año siguiente, 330 toneladas con 75. ¿Cuántas toneladas por trabajador emite el segundo año?
:::respuesta 4.4
Correcto.
:::
:::si 5
Es el primer año.
:::
:::si 5.5
Usaste los trabajadores del primer año.
:::
:::pista
Usa los dos datos del segundo año.
:::
:::solución
$330/75=4.4$. El total subió y por persona bajó de 5 a 4.4. Se informan los dos.
:::
### Reparto tercerizado
Una empresa vende sus camiones y contrata a otra para repartir lo mismo. Su alcance 1 baja a cero. ¿Qué dice el informe?
:::opciones
- Pasó al alcance 3 y el total es parecido :: Correcto. El camión sigue andando.
- Redujo sus emisiones :: Las mudó a la cuenta de otro.
- El transporte ya no es asunto suyo :: Se hace para ella: es alcance 3.
:::
:::pista
¿Hay menos camiones en la calle?
:::
:::solución
La primera. Por eso se piden siempre los tres alcances, o se dice cuál falta.
:::

## Cuándo no vale
- **Con factores viejos o de otro país.** El de la electricidad cambia cada año y depende de cómo se genera. Se anota la fuente y el año.
- **Con gastos en vez de cantidades.** Pasar soles a kilos sirve para una primera idea. Si sube el precio, sube la huella sin que nada haya cambiado.
- **Para comparar empresas.** Cada una decide qué incluye en el alcance 3.

## Para el informe
:::anota
"La huella de [año] fue de {1:25.5 toneladas, 0.85 por persona}. {2:No incluye el traslado diario del personal}."
1 arriba | el total y uno que se compara
2 abajo | lo que quedó fuera
:::

## Dónde leerlo
- GHG Protocol, <a href="https://ghgprotocol.org/calculation-tools-faq" target="_blank" rel="noreferrer">preguntas sobre alcances y factores</a>, en inglés.
- EPA, <a href="https://www.epa.gov/climateleadership/scope-3-inventory-guidance" target="_blank" rel="noreferrer">guía del alcance 3</a>, en inglés.
