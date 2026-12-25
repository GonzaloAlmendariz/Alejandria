---
en: what works, relative risk information
simbolos: ["N", "b", "r"]
alias: [información sobre riesgos, embarazo adolescente, prevención en colegios, HIV risk information, educación sexual, charlas]
preguntas: ["¿Sirven las charlas de prevención?", "¿Qué información cambia una conducta?"]
respuesta: "En Kenia, una sesión de 40 minutos que decía con quién el riesgo es mayor bajó 28 % los embarazos. El curso oficial, que solo pedía abstenerse, no cambió nada."
formula: |
  $$\text{evitados}=\n{1}{N}\cdot\n{2}{b}\cdot\n{3}{r}$$
  1 abajo | adolescentes en el programa
  2 arriba | parte que quedaría embarazada sin él
  3 abajo | parte que se evita
  lee | los embarazos evitados son las adolescentes, por la parte que quedaría embarazada, por la parte que se evita.
figura: politica-riesgo
confunde:
  - [factores-decision, "**\"Bajó 28 %, así que evitó 28 embarazos por cada 100 chicas.\"** Es falso. Sin el programa eran 5.4 por cada 100. Se evitaron cerca de 1.5."]
---
## La idea
En el oeste de Kenia los hombres mayores tenían VIH con mucha más frecuencia que los chicos de la misma edad de las alumnas. **Ellas no lo sabían.** El curso oficial decía que todo hombre es un riesgo y que había que esperar al matrimonio.

Se sortearon 328 escuelas en dos programas:

| Programa | Qué decía | Efecto en los embarazos |
|---|---|---|
| Curso oficial, con docentes capacitados | abstenerse | ninguno |
| Una sesión de 40 minutos | cuánto VIH hay en hombres de cada edad | 28 % menos |

La sesión mostraba un video corto y ponía las cifras en la pizarra. **Bajaron sobre todo los embarazos con hombres mayores.** Las chicas no dejaron de salir: cambiaron con quién.

**Enseña algo útil para cualquier campaña.** "Es peligroso" ya lo sabían. "Esto es cuatro veces más peligroso que aquello" les permitía elegir.

## Un ejemplo resuelto
En las escuelas de comparación, 5.4 % de las chicas tuvo un embarazo en el periodo. En un distrito con 1000 alumnas:
:::anota
$$\n{1}{1000}\cdot\n{2}{0.054}\cdot\n{3}{0.28}\approx15$$
1 abajo | alumnas
2 arriba | 54 embarazos sin la sesión
3 abajo | se evita esta parte
:::
Se evitan unos 15 embarazos. **Suena menos que "28 %" y es lo mismo.** Con una sesión que cuesta poco por alumna, sigue siendo barato.

## Problemas
### Costo por embarazo evitado
Una sesión cuesta 6 soles por alumna. De cada 1000 alumnas evita 15 embarazos. ¿Cuántos soles cuesta evitar cada uno?
:::respuesta 400
Correcto.
:::
:::si 6
Es el costo por alumna.
:::
:::si 90
Multiplicaste por 15. Se divide el costo total.
:::
:::pista
¿Cuánto cuesta la sesión de las mil?
:::
:::solución
$1000\cdot6/15=400$.
:::
### Otro punto de partida
En otro país el embarazo adolescente es de 12 % en el mismo periodo. Si la sesión lo bajara 25 %, ¿en cuántos puntos lo bajaría?
:::respuesta 3
Correcto.
:::
:::si 25
Es la parte que se evita, no los puntos.
:::
:::pista
25 % de 12.
:::
:::solución
$12\cdot0.25=3$ puntos.
:::
### Copiar la sesión
Un colegio peruano quiere usar la misma sesión, con las cifras de Kenia. ¿Qué falla?
:::opciones
- Que las cifras tienen que ser de aquí :: Correcto. La fuerza de la sesión era decir algo cierto y desconocido en ese lugar.
- Nada, la evidencia es buena :: Es buena para esa información, en ese lugar.
- Que las charlas nunca sirven :: Esta sirvió y otra no. Importa qué dice.
:::
:::pista
¿Qué ignoraban las alumnas de Kenia?
:::
:::solución
La primera. Primero se averigua qué creen las alumnas de aquí y en qué se equivocan.
:::

## Cuándo no vale
- **Si ya lo saben.** Repetir información conocida no cambia nada.
- **Si no pueden elegir.** Ante la violencia o la falta de dinero, saber no alcanza.
- **El embarazo se usó como señal.** No se midió el VIH de cada alumna.

## Para el informe
:::anota
"La sesión evitaría {1:unos 15 embarazos por cada 1000 alumnas, de los 54 que se esperan}. {2:Antes hay que encontrar qué dato desconocen aquí}."
1 arriba | la cantidad y la base
2 abajo | lo que falta para adaptarla
:::

## Dónde leerlo
- Dupas (2011), <a href="https://ccpr.ucla.edu/wp-content/uploads/2024/04/Do-Teenagers-Respond-to-HIV-Risk-Information_-Evidence-from-a-Field-Experiment-in-Kenya.pdf" target="_blank" rel="noreferrer">Do Teenagers Respond to HIV Risk Information?</a>, en inglés.
