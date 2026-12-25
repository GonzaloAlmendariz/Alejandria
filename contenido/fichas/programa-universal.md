---
en: evaluating a universal program, dose-response
simbolos: []
alias: [programa universal, programa para todo el país, no hay grupo de control, cobertura completa, evaluar una ley, evaluar una política nacional, dosis respuesta, full-coverage program, universal policy]
preguntas: ["El programa ya llega a todos, ¿cómo lo evalúo?", "¿Se puede medir el efecto de una ley nacional?"]
respuesta: "Si nadie quedó afuera, se busca en qué varió: la fecha, la intensidad, la edad o el país. Se mide el efecto de esa variación, no el total."
formula: |
  $$\text{efecto}=\frac{\n{1}{\Delta_{\text{más}}}-\n{2}{\Delta_{\text{menos}}}}{\n{3}{q_{\text{más}}-q_{\text{menos}}}}$$
  1 arriba | cambio donde hay más cobertura
  2 arriba | cambio donde hay menos
  3 abajo | cuánta cobertura más
  lee | la resta entre los dos cambios, entre la diferencia de cobertura.
figura: programa-universal
confunde:
  - [did, "Es la misma resta. Allí un grupo tiene programa y el otro no. Aquí los dos lo tienen, uno más que otro, y por eso se divide."]
  - [por-fases, "**\"Ya llega a todos, así que no se puede evaluar.\"** Es falso muchas veces. La otra ficha sirve si todavía se puede decidir el orden de entrada. Esta, cuando ya entró."]
---
## La idea
Un ministerio pide evaluar los desayunos escolares, que ya llegan a todo el país. No hay escuelas sin desayuno. **Casi siempre algo varió**, y ahí se busca la comparación:

| Lo que varió | Cómo se usa | Ficha |
|:--|:--|:--|
| La fecha | Unas regiones empezaron antes | [[prohibidas|Comparaciones con fechas distintas]] |
| La intensidad | En unos distritos llega al 90 % y en otros, al 50 % | Esta |
| La edad | Quien ya había terminado el colegio no lo recibió | [[edad-cohorte|Edad y generación]] |
| Una regla con corte | Más ración si la escuela pasa de 100 alumnos | [[rd|Regresión discontinua]] |
| El país | Se arma un país parecido con otros | [[sintetico|Control sintético]] |
| Solo el tiempo | Muchos años de datos antes y después | [[series-interrumpidas|Series interrumpidas]] |

Si nada varió, no hay evaluación de impacto posible. Se puede evaluar si el programa llega, a quién y con qué calidad, y proponer una variante que sí se compare: ración nueva en unas escuelas y la de siempre en otras. Esa suele ser la pregunta más útil, porque nadie va a quitar el programa.

**Con la intensidad** se compara el cambio de los lugares con más cobertura, $\Delta_{\text{más}}$, y el de los lugares con menos, $\Delta_{\text{menos}}$. Se divide entre la diferencia de sus coberturas, $q_{\text{más}}-q_{\text{menos}}$.

## Un ejemplo resuelto
Asistencia escolar en dos grupos de distritos, con cifras inventadas:

| Distritos | Cobertura | Cambio en la asistencia |
|:--|--:|--:|
| Con mucha | 90 % | 6 puntos |
| Con poca | 50 % | 4 puntos |

:::anota
$$\frac{\n{1}{6-4}}{\n{2}{0.9-0.5}}=5$$
1 arriba | lo que subió de más
2 abajo | la cobertura que tenían de más
:::
Pasar de no tener desayuno a tenerlo en todas las escuelas subiría la asistencia **5 puntos**, si cada punto de cobertura vale lo mismo.

Con el 90 % de cobertura se explican $0.9\cdot5=4.5$ de los 6 puntos. El 1.5 restante subió en todas partes por otra causa.

## Problemas
### Efecto de cobertura completa
En las provincias con 80 % de cobertura, la matrícula subió 9 puntos. En las de 30 %, subió 5. ¿Cuánto subiría con cobertura completa, frente a no tener el programa?
:::respuesta 8
Correcto.
:::
:::si 4
Es la diferencia entre los dos grupos. Corresponde a 50 puntos de cobertura, no a 100.
:::
:::si 11.25
Dividiste 9 entre 0.8. Eso atribuye al programa todo lo que subió, también lo que subió en todas partes.
:::
:::pista
La cobertura difiere en 0.5.
:::
:::solución
$(9-5)/(0.8-0.3)=8$.
:::
### Una ley el mismo día
Una ley sube el salario mínimo en todo el país el mismo día. ¿Qué comparación ayuda más?
:::opciones
- Zonas donde muchos ganaban el mínimo con zonas donde pocos lo ganaban :: Correcto. La ley cambia mucho las primeras y casi nada las segundas.
- El empleo del mes antes con el del mes después :: Ese mes pasaron más cosas. No se puede separar la ley de lo demás.
- Quienes están a favor de la ley con quienes están en contra :: La opinión no cambia lo que la ley hizo.
:::
:::pista
¿Dónde pega más fuerte la ley?
:::
:::solución
La primera. Se revisa que antes de la ley las dos clases de zona fueran parejas.
:::
### Cobertura que no es azar
El programa llegó más a los distritos con mejor gestión. ¿Qué problema trae?
:::opciones
- Esos distritos podrían haber mejorado más de todos modos :: Correcto. Se comprueba si antes del programa ya mejoraban más rápido.
- Ninguno, porque el programa llega a todos :: Llega con distinta intensidad, y esa diferencia tiene una causa.
- El efecto saldría siempre más chico :: Lo más probable es lo contrario. La buena gestión también sube la asistencia.
:::
:::pista
¿Por qué unos tienen más cobertura?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La cobertura depende de lo que mides.** Si se dio más donde peor iban, el programa parecerá malo.
- **El efecto no es parejo.** El primer 50 % puede rendir más que el último 10 %. Se dibuja el cambio según la cobertura antes de creer en una recta.
- **Lo que el programa cambió en todas partes no se ve.** Si subió los precios de todo el país, está en los dos grupos y se cancela.

## Para el informe
:::anota
"{1:El programa llega a todo el país y no existe un grupo sin él}. Comparamos distritos con 90 y 50 % de cobertura. {2:La cobertura completa se asocia con 5 puntos más de asistencia}. {3:No medimos los efectos comunes a todos los distritos}."
1 arriba | el límite del encargo, desde el inicio
2 abajo | lo que sí se pudo medir
3 abajo | lo que queda fuera
:::

## Dónde leerlo
- Basu, Meghani y Siddiqi, 2017, <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5815378/" target="_blank" rel="noreferrer">Evaluating the health impact of large-scale public policy changes</a>, en inglés. Recorre los métodos, con un ejemplo de cada uno.
