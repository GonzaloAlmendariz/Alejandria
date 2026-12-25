---
en: baseline survey
simbolos: []
alias: [línea de base, línea base, baseline, medición inicial, encuesta de entrada, línea de salida, endline]
preguntas: ["¿Para qué sirve una línea de base?", "¿Vale la pena pagarla?", "El programa ya empezó y no hay línea de base, ¿qué hago?"]
respuesta: "Es la medición que se hace antes de que empiece el programa. Muestra de dónde parte cada grupo y hace más precisa la comparación final."
formula: |
  $$\text{cambio}=\n{1}{\text{efecto}}+\n{2}{\text{tendencia}}$$
  1 arriba | lo que buscas
  2 abajo | lo que habría cambiado igual, sin el programa
  lee | la diferencia entre antes y después es el efecto más lo que habría cambiado de todas formas.
figura: linea-base
confunde:
  - [contrafactual, "**\"Con línea de base ya puedo medir el impacto.\"** Es falso. La línea de base dice cómo estaban antes. El contrafactual es cómo estarían ahora sin el programa. Hace falta también un grupo de comparación."]
---
## La idea
La **línea de base** (*baseline*) se mide antes de empezar, a los que tendrán el programa y a los que no. Sirve para cinco cosas:

1. **Ver si los grupos se parecen** antes de que nadie reciba nada.
1. **Ganar precisión.** Quien gastaba mucho suele seguir gastando mucho. Si descuentas eso, el error estándar baja.
1. **Restar la diferencia inicial,** si no hubo sorteo: [[did|diferencias en diferencias]].
1. **Definir grupos** con datos que el programa no pudo cambiar, como la pobreza inicial.
1. **Saber quién se perdió** entre las dos mediciones: [[perdidos|casos perdidos]].

No separa el efecto de lo que habría ocurrido igual. Si el ingreso sube 80 soles en los participantes y 50 en los demás, el antes y después informa 80. De esos, 50 habrían llegado de todas formas.

**Si el presupuesto es corto.** Con sorteo y muchos casos, se puede evaluar solo con la medición final: el sorteo ya hizo comparables a los grupos. Conviene pagar la línea de base cuando el resultado cambia poco de un año a otro en la misma persona, cuando no hubo sorteo, o cuando se necesita estudiar grupos.

**Si ya empezó el programa.** Hay tres salidas, de mejor a peor: registros de antes, como notas, planillas o censos; preguntas sobre el pasado que se recuerden bien, como si la casa tenía agua hace un año; y evaluar a quienes aún no entran. Preguntar cuánto se gastaba hace dos años da datos poco confiables.

## Problemas
### Parte del cambio que no es efecto
Los participantes pasaron de 900 a 1010 soles. El grupo de comparación, de 920 a 990. Si los dos habrían cambiado igual, ¿de cuántos soles es el efecto?
:::respuesta 40 soles
Correcto: 110 menos 70.
:::
:::si 110
Ese es el antes y después. Incluye los 70 soles que también ganó el otro grupo.
:::
:::si 20
Restaste los dos valores finales. Los grupos no partían del mismo punto.
:::
:::pista
Calcula el cambio de cada grupo y réstalos.
:::
:::solución
$(1010-900)-(990-920)=110-70=40$ soles.
:::
### Variable medida después
En la encuesta final se pregunta por el número de animales que tiene el hogar, para comparar por separado a los hogares pobres y a los demás. El programa entregó animales. ¿Cuál es el problema?
:::opciones
- El programa cambió la variable con la que se forman los grupos :: Correcto. Un hogar pobre que recibió animales aparece entre los no pobres. Los grupos se definen con la línea de base.
- La pregunta es difícil de responder :: Se responde bien. El problema es el momento en que se hace.
- Ninguno, si hubo sorteo :: El sorteo hace comparables a los grupos completos, no a los que se forman después con algo que el programa cambió.
:::
:::pista
¿Quiénes tienen animales al final, y por qué?
:::
:::solución
La primera. Es el mismo error de un [[malos|mal control]].
:::
### Uso de un presupuesto fijo
Un sorteo entre 2000 hogares. El resultado es el gasto de la última semana, que cambia mucho de una semana a otra en el mismo hogar. El dinero alcanza para dos rondas de encuestas. ¿Qué conviene más?
:::opciones
- Dos rondas después del programa :: Correcto. Si el gasto de hoy dice poco del que vendrá, la medición inicial ayuda poco. Promediar dos posteriores reduce la variación.
- Una ronda antes y una después, restadas :: Con un dato tan variable, restar agrega el ruido de la primera ronda.
- Una sola ronda, porque hubo sorteo :: Sería válido, pero desaprovecha la mitad del presupuesto.
:::
:::pista
¿Cuánto dice el gasto de hoy sobre el de dentro de un año?
:::
:::solución
La primera. La cuenta está en [[ancova|ajuste por la medición inicial]]: depende de la correlación entre las dos mediciones.
:::

## Cuándo no vale
- **Una línea de base no es todavía una meta.** Falta decir cuánto se puede mejorar: ve [[fijar-meta|fijación de una meta]].
- **Una línea de base tardía ya no es de base.** Si la gente sabe que entrará al programa, puede cambiar antes: deja de buscar trabajo, por ejemplo, porque espera un curso.
- **Medir también puede cambiar a la gente.** Preguntar por el lavado de manos hace que algunos se las laven más. Si se mide igual a los dos grupos, ese cambio se cancela en la resta.
- **Con otra pregunta u otra época del año** al final, la diferencia mezcla el cambio real con el de la medición.

## Para el informe
:::anota
"Antes del programa, los dos grupos tenían {1:ingresos parecidos} (900 y 920 soles). La medición se hizo {2:en marzo de los dos años}, con las mismas preguntas."
1 arriba | de dónde partían
2 abajo | por qué se pueden comparar
:::

## Dónde leerlo
- La evaluación de impacto en la práctica, capítulos 2 y 16, sobre indicadores y fuentes de datos.
- <a href="https://blogs.worldbank.org/en/impactevaluations/why-difference-difference-estimation-still-so-popular-experimental-analysis" target="_blank" rel="noreferrer">Cuándo ayuda la medición inicial</a>, blog del Banco Mundial, en inglés.
