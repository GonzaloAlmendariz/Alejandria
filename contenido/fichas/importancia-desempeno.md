---
en: importance-performance analysis
simbolos: [I, D]
alias: [importancia y desempeño, importancia y satisfacción, matriz de prioridades, cuadrantes, importancia derivada, importancia declarada, IPA, drivers de satisfacción, importance-performance analysis]
preguntas: ["¿Qué mejoro primero en un servicio?", "¿Cómo cruzo importancia y satisfacción?", "¿Dónde pongo las líneas de los cuadrantes?"]
respuesta: "Es un gráfico que cruza cuánto importa cada aspecto de un servicio con qué tan bien se hace. Lo que importa mucho y se hace mal va primero."
formula: |
  $$\text{brecha}=\n{1}{I}-\n{2}{D}$$
  1 abajo | cuánto importa, en promedio
  2 arriba | qué tan bien se hace, en la misma escala
  lee | la importancia menos el desempeño. Mientras más grande, más urgente.
figura: importancia-desempeno
confunde:
  - [correlacion, "**\"Lo que la gente dice que más importa es lo que más mueve su satisfacción.\"** Es falso. Son dos medidas. La declarada pregunta de frente. La derivada mira qué aspecto se mueve junto con la satisfacción general, y muchas veces ordenan distinto."]
---
## La idea
Se pregunta dos veces por cada aspecto del servicio: cuánto importa y qué tan bien se hace. Cada aspecto es un punto en el gráfico, y dos líneas lo dividen en cuatro zonas:

| | Se hace mal | Se hace bien |
|:--|:--|:--|
| **Importa mucho** | Prioridad | Mantener |
| **Importa menos** | Puede esperar | Quizá sobra esfuerzo |

**El punto débil son las líneas.** Nada dice dónde van. Suelen ponerse en el promedio de los aspectos, o en el centro de la escala. Un aspecto cerca de una línea cambia de zona con una décima.

**Una salida es la diagonal.** Donde importancia y desempeño valen lo mismo, la brecha es cero. Lo que está por encima importa más de lo que se cumple, y se ordena por distancia. No hay que elegir dónde cortar.

**Dos maneras de medir la importancia:**

- **Declarada:** "del 1 al 5, ¿cuánto le importa?". Casi todo sale muy importante.
- **Derivada:** la [[correlacion|correlación]] o los coeficientes de una [[recta|regresión]] con la satisfacción general. No pregunta nada más, y depende de cómo se calcule.

En el estudio de un banco, cada método dejó fuera al menos una de las cuatro prioridades del otro. Conviene mostrar las dos.

## Un ejemplo resuelto
Son datos inventados. Usuarios de una oficina municipal, con notas de 1 a 5.

| Aspecto | Importa | Se hace | Brecha | Zona |
|:--|--:|--:|--:|:--|
| Tiempo de espera | 4.7 | 2.9 | **1.8** | Prioridad |
| Claridad del trámite | 4.5 | 3.6 | **0.9** | Mantener |
| Horario | 4.2 | 3.4 | 0.8 | Prioridad |
| Trato | 4.6 | 4.4 | 0.2 | Mantener |
| Estacionamiento | 2.8 | 2.7 | 0.1 | Puede esperar |
| Local limpio | 3.9 | 4.5 | −0.6 | Quizá sobra |

Las líneas van en los promedios, 4.12 y 3.58.

:::anota
$$\n{1}{4.7}-\n{2}{2.9}=1.8$$
1 abajo | importa casi lo máximo
2 arriba | queda bajo la mitad de la escala
:::
**La espera va primero con cualquier método.** La claridad queda en "Mantener" por dos centésimas, aunque su brecha es mayor que la del horario, que cae en "Prioridad". Ahí se ve el problema de los cuadrantes.

## Problemas
### Brecha de un aspecto
La limpieza de un hospital importa 9.0 de 10 y su desempeño es 7.0. La señalización importa 8.2 y su desempeño es 7.3. ¿Cuál es la brecha más grande?
:::respuesta 2
Correcto. Es la limpieza.
:::
:::si 0.9
Esa es la de la señalización.
:::
:::si 1.7
Mezclaste los aspectos: la importancia de la limpieza con el desempeño de la señalización. Se resta dentro de cada uno.
:::
:::pista
Una resta por aspecto.
:::
:::solución
$9.0-7.0=2.0$ para la limpieza y $8.2-7.3=0.9$ para la señalización.
:::
### Importancias iguales
En una encuesta, doce aspectos reciben entre 4.6 y 4.9 de 5 en importancia. ¿Qué cambias la próxima vez?
:::opciones
- Hacer elegir: ordenar, o marcar el más y el menos importante :: Correcto. Cuando hay que elegir aparecen diferencias. Ve [[mejor-peor|mejor y peor]].
- Usar una escala de 1 a 10 :: Se juntarían entre 9 y 10. El problema es que nada obliga a escoger.
- Preguntar a más gente :: Con más gente se mide mejor la misma respuesta: que todo importa.
:::
:::pista
¿Cuesta algo decir que todo es muy importante?
:::
:::solución
La primera. Mientras tanto, se puede comparar con la importancia derivada.
:::

## Cuándo no vale
- **Las zonas dependen de las líneas.** En un estudio de atención primaria en Galicia, los ocho aspectos cayeron en "Mantener" con las líneas en el centro de la escala, y los ocho tenían brecha.
- **Sin su margen,** dos puntos cercanos parecen distintos. Se dibuja el intervalo o se dice que empatan.
- **El promedio esconde grupos.** El estacionamiento no importa en promedio, y puede impedir el acceso a quien usa silla de ruedas.
- **La lista la pone quien pregunta.** Un aspecto que no está en el cuestionario no saldrá. Antes conviene conversar con usuarios, en [[grupos-focales|grupos focales]].
- **La derivada no es causa.** Que dos notas suban juntas no asegura que mejorar una suba la otra.
- **El recorrido completo,** desde las correlaciones hasta qué mejorar primero, está en [[caso-factores]].

## En R
```r
a <- c("espera", "claridad", "horario", "trato", "estacionamiento", "local")
I <- c(4.7, 4.5, 4.2, 4.6, 2.8, 3.9); D <- c(2.9, 3.6, 3.4, 4.4, 2.7, 4.5)
zona <- ifelse(I > mean(I), ifelse(D < mean(D), "prioridad", "mantener"),
                            ifelse(D < mean(D), "puede esperar", "sobra"))
data.frame(a, brecha = I - D, zona)[order(D - I), ]
round(c(mean(I), mean(D)), 2)                           # 4.12 y 3.58
plot(D, I); abline(v = mean(D), h = mean(I)); abline(0, 1, lty = 2)
```

## Para el informe
:::anota
"El {1:tiempo de espera es la primera prioridad: importa 4.7 de 5 y se califica con 2.9}. Claridad y horario le siguen, {2:con brechas parecidas de 0.9 y 0.8}."
1 arriba | las dos notas, no solo la zona
2 abajo | sin fingir un orden entre ellas
:::

## Dónde leerlo
- <a href="https://www.psicothema.com/pdf/3301.pdf" target="_blank" rel="noreferrer">Ábalo, Varela y Rial (2006)</a>, abierto y en español. Trae los datos de Galicia y la propuesta de la diagonal.
- <a href="https://slunik.slu.se/kursfiler/FÖ0349/10294.1314/Martilla_James_1977.pdf" target="_blank" rel="noreferrer">Martilla y James (1977)</a>, en inglés. El artículo original, con un taller de autos.
- <a href="https://publications.aston.ac.uk/id/document/47494" target="_blank" rel="noreferrer">Importancia declarada y derivada en un banco</a>, abierto y en inglés.
