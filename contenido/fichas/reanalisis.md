---
en: reanalysis, robustness reproducibility, multiverse analysis
simbolos: ["m", "K"]
alias: [reanálisis, análisis con todas las decisiones, multiverso, curva de especificaciones, robustness check, multiverse analysis, specification curve]
preguntas: ["¿Cómo reviso un estudio que hizo otra consultora?", "¿El resultado cambia si se analiza de otra manera?"]
respuesta: "Se rehace el estudio con sus datos y después se repite con otras decisiones razonables. Se informa en cuántas versiones se mantiene el resultado."
formula: |
  $$\text{se mantiene}=\frac{\n{1}{m}}{\n{2}{K}}$$
  1 arriba | versiones con la misma conclusión
  2 abajo | versiones razonables
  lee | la parte en que se mantiene son las versiones con la misma conclusión, divididas entre todas las razonables.
figura: reanalisis
confunde:
  - [plan-analisis, "**\"Probé varios análisis y elegí el más claro.\"** Es falso que eso confirme algo. Con muchas pruebas, alguna sale. El plan previo evita elegir. El reanálisis muestra todas."]
  - [revisar-evaluacion, "Esa se hace leyendo el informe. Esta necesita sus datos y rehace las cuentas."]
  - [analisis-reproducible, "Esa ordena tu trabajo para que otro pueda repetirlo. Esta es lo que hace el otro."]
---
## La idea
Un cliente recibió un estudio de otra consultora y pide una segunda opinión. **Hay tres preguntas, en este orden:**

1. **¿Sale lo mismo?** Con sus datos y su código, ¿aparecen los mismos números?
1. **¿Hay errores?** Casos duplicados, una variable al revés, un filtro que quitó gente.
1. **¿Depende de cómo se hizo?** Con otras decisiones igual de razonables, ¿la conclusión es la misma?

Un equipo grande hizo esto con **110 artículos** recientes de economía y ciencia política, de revistas que exigen datos y código:

| Qué se vio | Resultado |
|:--|--:|
| Los números salen iguales | Más del 85 % |
| Artículos con algún error en el código | Cerca de 1 de cada 4 |
| Nuevos análisis que mantienen el signo y la significancia | 70 % |
| Tamaño del nuevo efecto frente al original | 98 % en el caso del medio |

**Casi todo se sostiene, y tres de cada diez versiones no.** Eso es en las revistas más cuidadosas. En un informe sin código publicado no hay forma de saberlo.

En la cuenta, $K$ son las versiones razonables y $m$ las que llegan a la misma conclusión.

## Un ejemplo resuelto
Un estudio dice que una capacitación sube el ingreso 90 soles. Su análisis tomó tres decisiones, y cada una admitía otra opción:

| Decisión | Opciones |
|:--|:--|
| Ingresos muy altos | Dejarlos, o recortar el 1 % |
| Personas sin dato de ingreso | Quitarlas, o contar cero |
| Controles | Ninguno, o edad y educación |

Son $2\cdot2\cdot2=8$ versiones. Los resultados, inventados: 90, 84, 71, 66, 38, 35, 24 y 20 soles. Con el mismo error estándar, solo las que pasan de 50 son significativas.
:::anota
$$\frac{\n{1}{4}}{\n{2}{8}}=\n{3}{50\,\%}$$
1 arriba | 90, 84, 71 y 66
2 abajo | todas las combinaciones
3 arriba | se mantiene en la mitad
:::
**Falta ver de qué depende.** Las cuatro que bajan son las que cuentan como cero a quien no dio su ingreso. Entonces la discusión no es sobre "el modelo". Es una sola pregunta: quienes no contestaron, ¿no ganan nada o no quisieron decirlo?

## Problemas
### Cuántas versiones
Hay tres maneras de tratar los valores extremos, dos de definir quién participó y cuatro grupos de controles. ¿Cuántas versiones salen?
:::respuesta 24
Correcto.
:::
:::si 9
Las sumaste. Cada opción se combina con todas las demás.
:::
:::si 3
Son las decisiones, no las combinaciones.
:::
:::pista
$3\cdot2\cdot4$.
:::
:::solución
$3\cdot2\cdot4=24$.
:::
### Parte que se mantiene
De 32 versiones, 20 llegan a la misma conclusión que el estudio. ¿Qué porcentaje se mantiene?
:::respuesta 62.5 0.1 %
Correcto. Está algo por debajo de lo visto en las revistas.
:::
:::si 37.5
Es la parte que cambia.
:::
:::si 160
Dividiste al revés.
:::
:::pista
20 entre 32.
:::
:::solución
$20/32=0.625$.
:::
### Qué decir al cliente
El resultado se mantiene en 7 de 8 versiones. La única que falla usa una definición de empleo que casi nadie usa. ¿Qué concluyes?
:::opciones
- El resultado es sólido y solo cambia con una definición poco usual, que se nombra :: Correcto. Cuenta la proporción y también cuál es la que falla.
- El estudio está mal, porque una versión lo contradice :: Con suficientes versiones casi siempre hay una que difiere.
- El resultado está probado al 87.5 % :: La parte que se mantiene no es una probabilidad de que sea cierto.
:::
:::pista
¿Todas las versiones son igual de razonables?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si el diseño está mal, repetirlo no lo arregla.** Un grupo de comparación mal elegido da lo mismo en las 24 versiones.
- **Las versiones se eligen antes de verlas.** Agregar solo las que cambian el resultado es tan malo como mostrar solo las que lo mantienen.
- **Las versiones no son independientes.** Usan los mismos datos, y no se tratan como 24 estudios.

## Para el informe
:::anota
"Con los datos y el código de la otra consultora {1:obtuvimos los mismos números}. {2:El resultado se mantiene en 4 de 8 versiones razonables}. {3:Depende de contar o no como cero a quienes no dijeron su ingreso}."
1 arriba | primero, si se reproduce
2 abajo | después, si resiste
3 abajo | de qué depende
:::

## Dónde leerlo
- Brodeur y otros, 2024, <a href="https://docs.iza.org/dp16912.pdf" target="_blank" rel="noreferrer">Mass Reproducibility and Replicability: A New Hope</a>, en inglés. Es un documento de trabajo.
