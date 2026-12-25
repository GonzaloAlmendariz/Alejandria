---
en: pre-analysis plan, pre-registration
simbolos: []
alias: [plan de análisis, plan de análisis previo, preregistro, pre-registro, pre-analysis plan, PAP, preregistration, p-hacking, búsqueda de significancia, jardín de senderos]
preguntas: ["¿Qué decido antes de ver los datos?", "¿Cómo evito que me acusen de elegir el resultado que convenía?"]
respuesta: "Es un documento escrito antes de analizar. Fija qué resultado se mirará primero, cómo se medirá y qué cálculo se hará."
formula: |
  $$P(\text{alguna alarma falsa})=1-\n{1}{0.95}^{\,\n{2}{k}}$$
  1 abajo | que una prueba no se equivoque
  2 arriba | cuántas maneras de analizar se probaron
  lee | la probabilidad de alguna alarma falsa es uno menos 0.95 elevado al número de análisis.
figura: plan-analisis
confunde:
  - [muchas, "**\"Solo hice una prueba, así que no hay problema.\"** Es falso si esa prueba se eligió después de mirar los datos. La otra ficha corrige por las pruebas que se informan. Aquí se trata de las que se pudieron hacer y nadie cuenta."]
---
## La idea
Un programa quiere mejorar el empleo. ¿Empleo es tener contrato, trabajar 20 horas o ganar el mínimo? ¿Se mide a los 6 o a los 12 meses? ¿Se incluye a los mayores de 60? Tres definiciones, dos plazos y dos grupos dan $3\cdot2\cdot2=12$ análisis razonables. Si el programa no sirve y los doce fueran independientes, habría 46 % de probabilidad de que alguno saliera estadísticamente significativo.

Nadie tiene que hacer trampa para que ocurra. Basta con mirar los datos, ver qué definición "funciona" y convencerse de que era la natural.

El **plan de análisis previo** (*pre-analysis plan*) se escribe antes, se fecha y se guarda donde otros lo puedan ver. Lleva poco:

1. **El resultado principal,** uno o dos, con su definición exacta y su fecha.
1. **La comparación:** quién contra quién, y con qué ajustes.
1. **Los grupos** que se compararán, con la dirección que se espera.
1. **Qué se hará** con los datos extremos y con quienes no respondan.
1. **El efecto mínimo detectable** con esa muestra.

Lo que no está en el plan se puede analizar igual. Se presenta aparte, como **exploratorio**: sirve para proponer una idea, no para confirmarla.

**Cambios.** Si algo obliga a cambiar el plan, se cambia, se anota el motivo y se informa qué habría dado la versión anterior.

## Problemas
### Análisis posibles
Hay 2 definiciones del resultado, 2 formas de tratar los datos extremos y 5 grupos posibles. Si el programa no tiene efecto y los análisis fueran independientes, ¿qué probabilidad habría de que al menos uno saliera significativo al 5 %?
:::respuesta 0.642 0.005
Correcto.
:::
:::si 0.37
Sumaste 2 + 2 + 5 = 9. Cada definición se combina con cada tratamiento y cada grupo: se multiplica.
:::
:::si 0.05
Ese es el riesgo si se hace un solo análisis, elegido antes.
:::
:::pista
Son $2\cdot2\cdot5$ análisis.
:::
:::solución
$1-0.95^{20}=0.642$. Los análisis de un mismo estudio se parecen entre sí, así que el riesgo real es menor, aunque sigue muy por encima de 5 %.
:::
### Hallazgo fuera del plan
El resultado principal no cambió. Al revisar otras variables, aparece que el programa redujo las faltas al trabajo ($p=0.02$). No estaba en el plan. ¿Cómo se informa?
:::opciones
- Aparte, como exploratorio, y diciendo cuántas variables se revisaron :: Correcto. Quien lee puede juzgar cuánto pesa, y otro estudio puede comprobarlo.
- Como el resultado principal, porque es el significativo :: Ese cambio, sin decirlo, es lo que el plan quiere evitar.
- No se informa, porque no estaba en el plan :: Se perdería información útil. El plan ordena los resultados, no los prohíbe.
:::
:::pista
¿Qué necesita saber el lector para no engañarse?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Un plan no arregla un mal diseño.** Dice que no se eligió el resultado, no que la comparación sea justa.
- **Un plan demasiado largo se incumple.** Escribirlo puede tomar semanas. Conviene limitarlo al resultado principal y a pocas preguntas más.
- **En un estudio con datos que ya existían,** quien escribe el plan pudo haberlos visto. Hay que declararlo.

## En R
```r
1 - 0.95^c(1, 12, 20)          # 0.05 0.46 0.64
```

## Para el informe
:::anota
"El resultado principal y su cálculo {1:se fijaron el 3 de marzo, antes de recibir los datos}. Los análisis de la sección 5 {2:no estaban previstos y son exploratorios}."
1 arriba | la fecha se puede comprobar
2 abajo | para que se lean con cautela
:::

## Dónde leerlo
- J-PAL, <a href="https://www.povertyactionlab.org/resource/pre-analysis-plans" target="_blank" rel="noreferrer">Pre-analysis plans</a>, con ventajas, críticas y enlaces a modelos. En inglés.
- La evaluación de impacto en la práctica, capítulo 13, sobre ciencia abierta.
