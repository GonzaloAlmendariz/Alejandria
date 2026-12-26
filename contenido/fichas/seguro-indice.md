---
en: index insurance, basis risk
simbolos: ["b", "m"]
alias: [seguro agrícola, seguro por índice, seguro paramétrico, seguro catastrófico, riesgo de base, Pisco, algodón, index insurance, parametric insurance, basis risk]
preguntas: ["¿Por qué los agricultores no compran un seguro barato?", "¿Qué es un seguro paramétrico?"]
respuesta: "Paga cuando un índice, como la lluvia o la cosecha del valle, pasa un límite. Es barato porque nadie visita la chacra. A veces no paga a quien sí perdió."
formula: |
  $$\frac{\n{1}{b}}{\n{2}{m}}$$
  1 arriba | años en que perdió y no cobró
  2 abajo | años en que perdió
  lee | el riesgo de base es la parte de los años malos en que el seguro no pagó.
figura: seguro-indice
confunde:
  - [perdida-anual, "El promedio dice cuánto cuesta el riesgo por año. El seguro cobra ese promedio, más sus gastos, y devuelve todo junto el año malo."]
  - [politica-seguro-campo, "Allí se ve cuántos lo compran según el precio. Aquí, cuántas veces falla al que lo compró."]
  - [perdida-pesa, "**\"No compran porque no entienden.\"** Es falso como regla. Un seguro que puede cobrar la prima y no pagar el año malo deja al agricultor peor que sin seguro."]
---
## La idea
Un seguro común manda a alguien a ver el daño. Para una chacra de dos hectáreas, esa visita cuesta más que la prima.

El **seguro por índice** no visita a nadie. Elige un número que todos pueden ver, como la lluvia o la cosecha promedio del valle. **Si el número baja de un límite, paga a todos.** Es rápido, barato y nadie puede fingir una pérdida.

Su defecto se llama **riesgo de base:** el valle tuvo buen año, a mí me cayó una plaga y no cobro.

En Pisco se probó con algodón desde 2008. El índice era la cosecha promedio del valle, estimada en 380 parcelas. En el primer año se vendieron **52 pólizas** en un valle con unos 3500 algodoneros. Una de cada cuatro personas creía que le pagarían según su propia cosecha.

## Un ejemplo resuelto
Se juntan 100 campañas inventadas de un agricultor. En 20 le fue mal. El índice pagó en 20 campañas, y solo 12 coincidieron.
:::anota
$$\frac{\n{1}{20-12}}{\n{2}{20}}=0.40$$
1 arriba | perdió y no cobró
2 abajo | campañas malas
:::
**Cuatro de cada diez veces que lo necesita, no paga.** En otras 8 campañas cobra sin haber perdido. En promedio sale igual, y para él no es lo mismo.

## Problemas
### Riesgo de base
Un agricultor perdió su cosecha en 15 campañas. El seguro le pagó en 9 de ellas. ¿Qué parte de sus años malos quedó sin cubrir?
:::respuesta 0.4
Correcto.
:::
:::si 0.6
Es la parte que sí se cubrió.
:::
:::si 6
Son las campañas. Falta dividir entre las malas.
:::
:::pista
¿En cuántas perdió y no cobró?
:::
:::solución
$(15-9)/15=0.4$.
:::
### Prima de un seguro
El seguro paga 1000 soles y se activa 6 de cada 100 años. Los gastos y la ganancia suman 40 soles, y el gobierno pone 30. ¿Cuántos soles paga el agricultor?
:::respuesta 70
Correcto.
:::
:::si 60
Es solo el pago promedio.
:::
:::si 100
Falta restar lo que pone el gobierno.
:::
:::pista
Pago promedio, más gastos, menos el subsidio.
:::
:::solución
$1000\cdot0.06+40-30=70$.
:::
### Qué índice elegir
En un valle con riego, la cosecha casi no depende de la lluvia. Proponen un seguro por lluvia porque el dato es gratis. ¿Qué se dice?
:::opciones
- Que se busque un índice que siga a la cosecha :: Correcto. Un dato fácil que no la sigue deja casi todo sin cubrir.
- Que sirve, porque es barato :: Pagaría en años cualquiera.
- Que ningún índice sirve :: La cosecha promedio del valle puede seguirla bastante bien.
:::
:::pista
¿El índice baja cuando baja la cosecha?
:::
:::solución
La primera. Se comprueba con años pasados antes de vender una sola póliza.
:::

## Cuándo no vale
- **Para pérdidas de una sola persona.** Una plaga o un robo no mueven el índice. Hace falta otro apoyo.
- **Con pocos años de datos.** El límite se fija con las cosechas pasadas. Con diez años, la prima es casi una apuesta.
- **Solo con el precio.** En Pisco también pesaron el banco, que casi no lo ofrecía, y la espera de un seguro del Estado.

## Para el informe
:::anota
"El seguro habría pagado en {1:12 de las 20 campañas malas}. {2:No cubre plagas ni pérdidas de una sola chacra}."
1 arriba | probado con años pasados
2 abajo | dicho antes de vender
:::

## Dónde leerlo
- Boucher, <a href="https://basis.ucdavis.edu/sites/g/files/dgvnsk466/files/inline-files/Boucher-FAO-1.pdf" target="_blank" rel="noreferrer">un seguro para el algodón en el valle de Pisco</a>, 2010, en inglés.
