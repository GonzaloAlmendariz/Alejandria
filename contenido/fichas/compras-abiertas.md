---
en: open contracting data
simbolos: ["M", "f"]
alias: [SEACE, OCDS, contrataciones abiertas, OECE, OSCE, datos de licitaciones, proveedores del estado]
preguntas: ["¿De dónde saco los contratos de una entidad?", "¿Por qué el total de contratos me sale el triple?"]
respuesta: "El OECE publica las compras del Estado desde 2003. Hay tablas distintas para convocatorias, adjudicaciones y contratos. Al unirlas, un monto puede repetirse y sumarse varias veces."
formula: |
  $$\text{suma}=\sum \n{1}{M_i}\cdot\n{2}{f_i}$$
  1 arriba | monto del contrato
  2 abajo | filas en que aparece
  lee | la suma de una tabla unida cuenta cada contrato tantas veces como filas tenga.
figura: compras-abiertas
confunde:
  - [unir-bases, "**\"Sumé la columna y el proveedor ganó 180 millones.\"** Es falso si cada contrato ocupa una fila por producto. Se suma una vez por contrato."]
---
## La idea
Las compras del Estado peruano se publican desde 2003, gratis y con un formato que usan muchos países. A fines de 2026 había más de 2.7 millones de convocatorias. Con eso se responde quién vende, a quién, cuánto y con cuántos competidores.

**Cada compra pasa por varias tablas:**

| Tabla | Una fila es | Filas |
|---|---|--:|
| Convocatoria | un pedido que se anuncia | 2 760 591 |
| Adjudicación | alguien que ganó | 2 015 970 |
| Contrato | un acuerdo firmado | 1 325 522 |

Los números no coinciden y no tienen por qué: hay convocatorias sin ganador y otras con varios.

**El error más común está al unirlas.** Un contrato por cinco productos ocupa cinco filas, cada una con el monto completo. Al sumar, se cuenta cinco veces.

## Un ejemplo resuelto
Una empresa tiene dos contratos inventados. Uno de 50 millones, con 3 productos. Otro de 30 millones, con uno.
:::anota
$$\n{1}{50\cdot3}+30\cdot1=\n{2}{180}$$
1 arriba | el mismo contrato, tres filas
2 abajo | y ganó solo 80
:::
**Cómo se evita.** Antes de sumar se deja una fila por contrato. Después se comprueba: el número de filas debe ser igual al número de códigos de contrato distintos.

Y se toman diez contratos al azar y se comparan con la ficha en la página. Toma veinte minutos.

## Problemas
### Suma inflada
Una tabla unida tiene un contrato de 20 mil soles en 4 filas y otro de 10 mil en 2 filas. ¿Cuántos miles de soles suma la columna de montos?
:::respuesta 100
Correcto.
:::
:::si 30
Es el total correcto. La pregunta es qué da la columna.
:::
:::pista
¿Cuántas veces aparece cada uno?
:::
:::solución
$20\cdot4+10\cdot2=100$. El valor correcto es 30.
:::
### Convocatorias sin ganador
De 500 convocatorias, 430 tuvieron al menos un ganador. ¿Qué porcentaje quedó sin ganador?
:::respuesta 14
Correcto.
:::
:::si 86
Es el porcentaje con ganador.
:::
:::pista
¿Cuántas faltan para 500?
:::
:::solución
$70/500=0.14$.
:::
### Un proveedor con dos nombres
En la base, la misma empresa aparece como "Constructora Sol SAC" y "CONSTRUCTORA SOL S.A.C.". ¿Con qué se agrupa?
:::opciones
- Con el número de RUC :: Correcto. El nombre se escribe de muchas formas y el RUC es uno.
- Con el nombre en mayúsculas :: Arregla unos casos. Los puntos y las abreviaturas siguen.
- Con el monto :: Dos empresas pueden tener contratos iguales.
:::
:::pista
¿Qué dato de una empresa no cambia según quién lo escriba?
:::
:::solución
La primera. El RUC identifica a la empresa. En los consorcios hay que mirar además quiénes lo forman.
:::

## Cuándo no vale
- **Las compras pequeñas.** Las que están por debajo del monto mínimo siguen otras reglas y pueden no figurar igual.
- **El monto firmado no es el pagado.** Los adicionales y las reducciones llegan después: ve [[costo-final|adicionales de un contrato]].
- **Contratos sin enlace.** La revisión internacional de esta base encontró contratos que no se conectan con su adjudicación.

## Para el informe
:::anota
"Entre 2022 y 2025 la entidad firmó {1:412 contratos, contados una vez cada uno}. {2:Datos del OECE, descargados el 3 de febrero de 2026}."
1 arriba | la unidad que se contó
2 abajo | fuente y fecha
:::

## Dónde leerlo
- Open Contracting Partnership, <a href="https://data.open-contracting.org/en/publication/135" target="_blank" rel="noreferrer">ficha de los datos del OECE</a>, en inglés. De ahí salen los conteos y las fallas encontradas.
- <a href="https://www.gob.pe/52005-acceder-al-portal-de-contrataciones-abiertas-de-la-compra-publica-ocds" target="_blank" rel="noreferrer">Portal de Contrataciones Abiertas</a>.
