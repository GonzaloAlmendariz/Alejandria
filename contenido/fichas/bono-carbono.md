---
en: carbon credits, offsets, additionality
simbolos: ["b", "o", "k"]
alias: [bono de carbono, crédito de carbono, compensar emisiones, carbono neutral, REDD, deforestación evitada, compensación, carbon offset, carbon credit]
preguntas: ["¿Sirven los bonos de carbono?", "¿Una empresa puede decir que es carbono neutral?"]
respuesta: "Un crédito vale lo que se habría emitido sin el proyecto menos lo que se emitió. Si esa primera cifra se infla, se venden toneladas que nadie evitó."
formula: |
  $$\n{1}{b}-\n{2}{o}-\n{3}{k}$$
  1 arriba | pérdida sin el proyecto, estimada
  2 abajo | pérdida que hubo
  3 arriba | lo que se mudó a otro lado
  lee | lo evitado es lo que se habría perdido menos lo que se perdió, menos lo que se mudó a otro sitio.
figura: bono-carbono
confunde:
  - [adicionalidad, "Es la misma pregunta: qué habría pasado sin esto. Aquí quien estima esa cifra también cobra por ella."]
---
## La idea
Un bosque en peligro recibe un proyecto que lo cuida. Las toneladas que no se emitieron se venden como créditos, y una empresa los compra para compensar las suyas.

**Lo que no se emitió no se puede ver.** Se estima cuánto bosque se habría perdido sin el proyecto. Si se exagera, salen más créditos.

Una revisión de 2024 juntó 14 estudios sobre 2346 proyectos. **Menos de 16 de cada 100 créditos correspondían a una reducción real.** Cambió según el tipo:

- Destruir un gas industrial, HFC-23: 68 %
- Evitar deforestación: 25 %
- Cocinas mejoradas: 11 %
- Parques eólicos en China: ninguna reducción que se pudiera distinguir de cero

Hay pocos estudios por tipo. El de los parques eólicos es uno solo.

## Un ejemplo resuelto
Un proyecto inventado cuida un bosque de 20 mil hectáreas. Dice que sin él se perderían 1000. Se perdieron 100.
:::anota
$$\n{1}{1000}-\n{2}{100}=900\qquad\n{3}{250}-100=150$$
1 arriba | según el proyecto
2 abajo | lo que se perdió
3 arriba | lo que perdieron bosques parecidos
:::
Se vendieron créditos por 900 hectáreas y se salvaron 150: **uno de cada seis.** Todo depende de con quién se compara.

## Problemas
### Hectáreas evitadas
Bosques parecidos perdieron 400 hectáreas. El del proyecto perdió 120, y en la zona vecina se talaron 80 más por los que se mudaron. ¿Cuántas se evitaron?
:::respuesta 200
Correcto.
:::
:::si 280
Falta restar lo que se mudó.
:::
:::si 360
Lo que se mudó se resta.
:::
:::pista
Resta también la tala que se fue al lado.
:::
:::solución
$400-120-80=200$.
:::
### Compra de créditos
Una empresa emite 5000 toneladas. Compra créditos de un tipo donde solo 25 de cada 100 son reales. ¿Cuántos debería comprar para cubrir sus 5000?
:::respuesta 20000
Correcto.
:::
:::si 6250
Eso es agregar 25 %. Hay que dividir entre 0.25.
:::
:::si 1250
Con 5000 créditos solo cubre esta cantidad.
:::
:::pista
Divide entre la parte real.
:::
:::solución
$5000/0.25=20\,000$.
:::
### Carbono neutral
Un cliente compró créditos por todo lo que emite y quiere anunciar que su producto no contamina. ¿Qué se le recomienda?
:::opciones
- Decir cuánto emite, cuánto redujo y qué compró, por separado :: Correcto. Cada cifra se puede revisar.
- Anunciarlo, ya pagó :: Pagar no asegura que se evitaran esas toneladas.
- No comprar nunca :: Algunos proyectos sí reducen. Se elige mirando la evidencia.
:::
:::pista
¿Qué parte puede probar?
:::
:::solución
La primera. Primero va lo que redujo en su propia operación.
:::

## Cuándo no vale
- **Si el bosque se quema después.** Lo emitido por el cliente ya está en el aire. El cuidado del bosque puede terminar.
- **Con un proyecto que se iba a hacer igual.** Si el parque eólico ya era rentable, el crédito no logró nada.
- **Con el promedio de un tipo.** Un proyecto puede ser mucho mejor que los de su clase. Se pide su evaluación.

## Para el informe
:::anota
"El proyecto evitó la pérdida de {1:150 hectáreas frente a bosques parecidos}. {2:Vendió créditos por 900}."
1 arriba | la comparación, dicha
2 abajo | la diferencia, sin adjetivos
:::

## Dónde leerlo
- Probst y otros, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11564741" target="_blank" rel="noreferrer">cuánto reducen los proyectos que venden créditos</a>, Nature Communications, 2024, en inglés.
