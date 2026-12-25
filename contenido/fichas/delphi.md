---
en: Delphi method
simbolos: []
alias: [método delphi, delfos, consenso de expertos, rondas de expertos, panel de expertos, delphi method, consensus]
preguntas: ["¿Cómo se pone de acuerdo a un grupo de expertos?", "No hay datos, ¿cómo uso lo que saben los especialistas?"]
respuesta: "Varias personas expertas responden el mismo cuestionario por separado y sin dar su nombre. Ven el resumen, vuelven a responder, y se detiene con una regla fijada antes."
formula: |
  $$\text{acuerdo}=\frac{\n{1}{\text{quienes puntúan alto}}}{\n{2}{\text{quienes respondieron}}}$$
  1 arriba | por ejemplo, 6 o 7 en una escala de 7
  2 abajo | en esa ronda, no en la primera
  lee | el acuerdo es la parte de quienes respondieron que puntuó alto.
figura: delphi
confunde:
  - [rangos-expertos, "Esa pide un número con su rango y combina las respuestas. Esta busca en qué está de acuerdo un grupo, por rondas."]
  - [grupos-focales, "**\"Es una reunión de expertos.\"** Es falso. No se ven ni saben quién dijo qué. En una reunión, el más conocido habla primero y los demás se acomodan."]
---
## La idea
Hay que elegir los indicadores de un programa nuevo y no hay datos. Se podría reunir a doce especialistas en una sala. Hablaría la persona con más cargo, y las otras once dirían que están de acuerdo.

El **método Delphi** evita eso con cuatro reglas:

1. **Anonimato.** Nadie sabe quién dijo qué. Solo quien coordina.
2. **Rondas.** El mismo cuestionario se responde dos o más veces.
3. **Resumen entre rondas.** Cada persona ve cómo respondió el grupo y por qué, y puede cambiar.
4. **Una regla para terminar,** escrita antes de empezar.

**Cómo va una ronda.** En la primera se agregan ideas y se puntúan. En la segunda se devuelve el resumen: "la mitad puso 6 o más; quienes pusieron 2 dicen que no hay cómo medirlo". Cada quien confirma o cambia, y da su razón si se aparta. Con dos o tres rondas suele bastar.

**Qué es acuerdo.** Se fija antes. Una regla usada es que el 75 % o más puntúe 6 o 7 en una escala de 7. Decidirla después de ver los resultados permite aprobar lo que uno quería.

## Un ejemplo resuelto
Veinte especialistas puntúan tres indicadores. Regla: se queda si 75 % o más puntúa 6 o 7. Cifras inventadas.

| Indicador | Ronda 1 (20 responden) | Ronda 2 (16 responden) | Decisión |
|:--|--:|--:|:--|
| Asistencia mensual | 16 (80 %) | 14 (88 %) | Se queda |
| Satisfacción | 9 (45 %) | 5 (31 %) | Sale |
| Lectura en segundo grado | 12 (60 %) | 12 (75 %) | Se queda |

:::anota
$$\frac{\n{1}{12}}{\n{2}{16}}=0.75$$
1 arriba | los mismos doce que en la ronda 1
2 abajo | cuatro ya no respondieron
:::
**Cuidado con la lectura.** En la ronda 1 la aprobaron 12 y en la 2, también 12. El acuerdo subió porque se fueron cuatro personas, no porque alguien cambiara de opinión. Hay que mirar quiénes se fueron, y qué habían puesto.

## Problemas
### Porcentaje de acuerdo
En la segunda ronda responden 24 personas de las 30 que empezaron. Un punto recibe 6 o 7 de 18. ¿Qué proporción está de acuerdo?
:::respuesta 0.75
Correcto. Con la regla de 75 % se queda, y se informa que seis no respondieron.
:::
:::si 0.6
Dividiste entre las 30 del inicio. Se usan las que respondieron en esa ronda.
:::
:::si 0.8
Esa es la proporción que respondió.
:::
:::pista
¿Cuántas respondieron en esta ronda?
:::
:::solución
$18/24=0.75$.
:::
### Una sola ronda
Un estudio envió una encuesta a 50 expertos, una sola vez, y lo llama Delphi. ¿Qué le falta?
:::opciones
- Que vean el resumen del grupo y vuelvan a responder :: Correcto. Sin eso es una encuesta a expertos, que también puede servir y se llama así.
- Más expertos :: Cincuenta son bastantes. El problema es otro.
- Reunirlos en persona :: Eso le quitaría el anonimato.
:::
:::pista
¿Qué pasa entre una ronda y otra?
:::
:::solución
La primera.
:::
### Quién entra al panel
Diseñas un programa de salud para comunidades nativas y armas el panel. ¿A quién invitas?
:::opciones
- A personal de salud de la zona, dirigentes de las comunidades e investigadores :: Correcto. El acuerdo solo vale para quienes participaron, así que importa quiénes son.
- A doce investigadores reconocidos :: Estarán de acuerdo entre ellos en lo que ninguno ha vivido.
- A quienes ya apoyan el programa :: Se obtendrá acuerdo, y no servirá.
:::
:::pista
¿Quién conoce lo que los demás no ven?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Estar de acuerdo no es tener razón.** Un panel puede coincidir en un error. Si hay datos, se usan los datos.
- **Forzar el acuerdo.** Repetir rondas hasta que los que piensan distinto se cansen. El desacuerdo que queda es un resultado y se informa.
- **Mucha gente se va.** Entre rondas suele perderse una de cada cuatro o cinco personas.

## Para el informe
:::anota
"Veinte especialistas respondieron la primera ronda y {1:16 la segunda}. {2:Se fijó antes que el acuerdo sería 75 % o más}. Dos de los tres indicadores lo alcanzaron. {3:Quienes no aprobaron la satisfacción dicen que casi todos contestan bien}."
1 arriba | cuántos quedaron
2 abajo | la regla, y que fue previa
3 abajo | la razón del desacuerdo también enseña
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11346927" target="_blank" rel="noreferrer">DELPHISTAR, 2024</a>, en inglés. Lista de lo que hay que informar, hecha con un Delphi: respondieron 91, 69 y 56 personas en sus tres rondas.
