---
en: critical appraisal, risk of bias assessment
simbolos: []
alias: [revisión crítica, lectura crítica, evaluación de calidad, riesgo de sesgo, risk of bias, critical appraisal, metaevaluación]
preguntas: ["Me pasaron una evaluación, ¿le puedo creer?", "¿Qué reviso primero en un informe de impacto?"]
respuesta: "Es una lectura en orden: con quién se compara, quién falta, qué se midió, qué se eligió informar y a quién se aplica el resultado."
figura: revisar-evaluacion
confunde:
  - [criterios-evaluacion, "Esos criterios juzgan un programa. Esta lista juzga el estudio que lo evaluó."]
  - [ficha-tecnica, "**\"Una muestra grande y representativa garantiza una buena evaluación.\"** Es falso. Garantiza que describe bien a la población. Que la diferencia se deba al programa depende de con quién se comparó."]
---
## La idea
Un cliente envía un informe de 80 páginas que dice "el programa subió el ingreso 30 %" y pregunta si puede usarlo. No hace falta rehacer el estudio. Hace falta leerlo **en el orden en que se puede caer**: si falla la comparación, lo demás ya no importa.

### Ocho preguntas en orden
| Pregunta | Dónde se busca | Señal de alarma |
|---|---|---|
| 1. ¿Con quién se compara? | Metodología | Solo antes y después, o participantes contra quienes no quisieron entrar |
| 2. ¿Por qué unos recibieron y otros no? | Selección de participantes | No lo dice, o se eligió a los que estaban peor o mejor |
| 3. ¿Se parecían al inicio? | Tabla de balance | No hay tabla, o hay diferencias grandes sin comentar |
| 4. ¿Cuántos se perdieron, y de qué grupo? | Diagrama de participantes | Más pérdida de un lado |
| 5. ¿Quién midió, y cómo? | Instrumentos | Los propios ejecutores entrevistan, o cada grupo tiene otro cuestionario |
| 6. ¿El error estándar respeta el diseño? | Notas de las tablas | Se sorteó por escuela y se analizó por alumno, sin corregir |
| 7. ¿Se eligió qué informar? | Plan previo, anexos | Veinte resultados medidos y dos en el resumen |
| 8. ¿A quién se aplica? | Conclusiones | Se generaliza al país desde un distrito voluntario |

Cada una tiene su ficha: [[metodos|supuestos de cada método]], [[sesgo-seleccion|sesgo de selección]], [[balance|balance inicial]], [[perdidos|casos perdidos]], [[agrupados|errores por conglomerado]], [[plan-analisis|plan de análisis previo]] y [[otro-lugar|validez en otro lugar]].

**Tres respuestas posibles, no dos.** "Sí", "no" y **"no se dice"**. La tercera no es una falta del programa. Se pregunta a los autores antes de concluir.

## Un ejemplo resuelto
Resumen de un informe inventado: "Se capacitó a 300 productores. Un año después, los 210 que respondieron ganaban 30 % más que al inicio ($p<0.01$). El programa debe llevarse a todo el país".

1. **Comparación:** cada uno consigo mismo, un año antes. No hay grupo de comparación. Si los precios del café subieron, todos ganaron más.
1. **Pérdida:** faltan 90 de 300, el 30 %. Pueden ser los que dejaron el campo porque les fue mal.
1. **Selección:** no dice cómo entraron los 300.
1. **Alcance:** 300 productores de una zona no son el país.

El $p<0.01$ no responde a ninguna de esas dudas. Dice que el aumento no es azar de la muestra. **Conclusión:** el informe muestra que el ingreso de quienes respondieron subió 30 %. No permite decir cuánto se debe al programa.

### Cómo escribir la revisión
Primero, qué sí se puede usar. Después, qué no y por qué. Al final, qué haría falta para responder la pregunta. Una revisión que solo enumera fallas no ayuda a decidir.

## Problemas
### Primera pregunta
"El 85 % de los participantes está satisfecho y el 60 % consiguió empleo". ¿Qué falta para saber si el programa sirvió?
:::opciones
- Cuántos habrían conseguido empleo sin el programa :: Correcto. Si en gente parecida también es 60 %, no aportó nada en eso.
- El margen de error del 60 % :: Ayuda, pero un 60 % exacto tampoco diría qué habría pasado sin programa.
- Una muestra más grande :: Daría el 60 % con más precisión. La pregunta seguiría abierta.
:::
:::pista
¿Con qué se compara el 60 %?
:::
:::solución
La primera.
:::
### Pérdida de participantes
Se sortearon 500 personas por grupo. Al final respondieron 450 con programa y 350 sin él. ¿Cuántos **puntos porcentuales** de diferencia hay entre las dos tasas de respuesta?
:::respuesta 20
Correcto. Es una diferencia grande y hay que mostrar qué pasa en el peor caso.
:::
:::si 100
Esas son personas. Falta dividir entre 500.
:::
:::si 22.2
Dividiste entre 450. Cada tasa se calcula sobre los sorteados.
:::
:::pista
$450/500$ y $350/500$.
:::
:::solución
$90-70=20$ puntos. Se usan [[cotas-lee|cotas]] para ver entre qué valores puede estar el efecto.
:::
### Corrección que falta
Se sortearon 20 escuelas y se analizaron 2000 alumnos como si se hubieran sorteado uno por uno. ¿Qué parte del informe queda en duda?
:::opciones
- El error estándar y el valor p :: Correcto. Los alumnos de una escuela se parecen, y el error real es mayor que el informado.
- El efecto estimado :: Con sorteo de escuelas, la diferencia sigue acertando en promedio. Lo que falla es su margen.
- El sorteo :: Sortear escuelas es válido. El problema está en el análisis.
:::
:::pista
¿Cuántas decisiones al azar hubo?
:::
:::solución
La primera. Con el [[deff|efecto de diseño]] se puede calcular a mano cuánto debería crecer el error.
:::

## Cuándo no vale
- **Sumar puntos y sacar una nota** esconde lo importante. Un estudio sin grupo de comparación no se compensa con un buen cuestionario.
- **Que algo no esté en el informe** no prueba que no se hizo. Se pregunta.
- **Una evaluación sin comparación puede servir** para otra cosa: saber si se ejecutó lo previsto, a quién llegó o qué opinan los participantes.
- **Esta lista es para un estudio ajeno.** Antes de entregar uno propio, también hay que rehacer sus cuentas: de eso trata el [[control-calidad|control de calidad]].
- **La lista no reemplaza conocer el tema.** Alguien del sector ve problemas que ninguna lista incluye.
- **Antes de los métodos, las cifras:** [[orden-magnitud]] y [[cuentas-imposibles]] se aplican sin tener la base.

## Para el informe
:::anota
"El estudio muestra que el ingreso subió 30 % entre quienes respondieron. {1:No permite atribuir ese aumento a la capacitación}, porque no hay grupo de comparación y falta el 30 % de los participantes. {2:Recomendamos comparar con los inscritos que quedaron en espera}."
1 arriba | qué no se puede decir, y por qué
2 abajo | qué hacer ahora
:::

## Dónde leerlo
- 3ie, <a href="https://www.3ieimpact.org/sites/default/files/2021-10/SR47-Online-appendix-C-Risk-of-bias-assessment-tool.pdf" target="_blank" rel="noreferrer">Risk of bias assessment tool</a>, en inglés. Trae las preguntas y las reglas para responder "sí", "no" o "no está claro", con sorteo y sin él.
- JBI, <a href="https://jbi.global/sites/default/files/2020-07/Checklist_for_Quasi-Experimental_Appraisal_Tool.pdf" target="_blank" rel="noreferrer">lista para estudios sin sorteo</a>, en inglés. No se leyó completa para esta ficha.
