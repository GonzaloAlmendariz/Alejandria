---
en: Wilson score interval
simbolos: ["z²/n"]
alias: [intervalo de Wilson, intervalo de una proporción, Agresti-Coull, intervalo de Wald, porcentajes extremos, intervalo para porcentajes chicos]
preguntas: ["Mi intervalo baja de 0 %. ¿Qué hago?", "¿Qué margen pongo si el porcentaje es 0 % o 100 %?"]
respuesta: "Con porcentajes cercanos a 0 o a 100 y pocos casos, el intervalo usual falla. El de Wilson respeta el rango y sirve aunque nadie haya dicho que sí."
formula: |
  $$\frac{\n{1}{\hat p+\dfrac{z^2}{2n}}\pm\n{2}{z\sqrt{\dfrac{\hat p(1-\hat p)}n+\dfrac{z^2}{4n^2}}}}{\n{3}{1+\dfrac{z^2}n}}$$
  1 arriba | el centro, corrido hacia el 50 %
  2 arriba | el margen, que nunca llega a cero
  3 abajo | casi 1 cuando hay muchos casos
  lee | la proporción más z cuadrado entre 2 n, más y menos el margen, todo dividido entre 1 más z cuadrado entre n.
figura: wilson
calculadora: wilson
confunde:
  - [intervalo, "**\"Si nadie dijo que sí, el margen es cero.\"** Es falso. La fórmula usual da cero porque usa la proporción observada para calcular su propio error. Con 0 de 20, el porcentaje real puede llegar a 16 %."]
  - [lista-valores, "Es la misma idea: el intervalo reúne los valores que los datos no rechazan. La otra ficha lo hace con un promedio."]
---
## La idea
El intervalo usual es $\hat p\pm1.96\sqrt{\hat p(1-\hat p)/n}$. Tiene dos fallas cuando el porcentaje es muy bajo o muy alto. Es parejo hacia los dos lados y puede bajar de 0 %. Además calcula el error con el mismo $\hat p$ que puede estar mal: si salió 0, el error sale 0.

Wilson hace la pregunta de otro modo: ¿con qué valores reales $p$ sería normal haber visto $\hat p$?
:::anota
$$\lvert\hat p-\n{1}{p}\rvert\le z\sqrt{\frac{\n{2}{p(1-p)}}n}$$
1 abajo | un valor real que se pone a prueba
2 arriba | el error se calcula con ese valor, no con $\hat p$
:::

Al elevar al cuadrado queda una ecuación de segundo grado en $p$. Sus dos soluciones son los extremos del intervalo, y son la fórmula de arriba.

**Un atajo.** Con $z^2\approx4$, el centro es casi $(x+2)/(n+4)$: como agregar dos síes y dos noes. Si después se usa la fórmula usual con esos números, el resultado es muy parecido. Se llama intervalo de Agresti y Coull.

## Un ejemplo resuelto
De 20 centros de salud visitados, 2 no tenían vacunas: 10 %.

| Método | Desde | Hasta |
|:--|--:|--:|
| Usual | −3.1 % | 23.1 % |
| Wilson | 2.8 % | 30.1 % |

El de Wilson no es parejo: baja 7 puntos y sube 20. Es lo razonable, porque debajo de 10 % hay poco sitio y encima hay mucho.

Si ninguno de los 20 centros hubiera fallado, el usual daría "0 % ± 0". El de Wilson va de 0 % a 16.1 %.

## Problemas
### Ninguno de cincuenta
De 50 escuelas visitadas, ninguna tiene el techo en riesgo. ¿Hasta qué porcentaje llega el intervalo de Wilson al 95 %?
:::respuesta 7.1 0.05 %
Correcto.
:::
:::si 0
Eso daría la fórmula usual. Con 3 % de escuelas en riesgo, una muestra de 50 sale limpia una de cada cinco veces.
:::
:::si 7.7
Dividiste $z^2$ entre 50. Va entre $50+z^2$.
:::
:::pista
Con $\hat p=0$, el extremo alto es $z^2/(n+z^2)$, con $z^2=3.84$.
:::
:::solución
$3.84/(50+3.84)=0.071$. La "regla del tres" de la [[poisson]], $3/50=6$ %, es parecida: esa deja el 5 % de un solo lado.
:::
### Centro corregido
De 36 personas, 3 dijeron que sí. ¿Qué porcentaje queda al agregar dos síes y dos noes?
:::respuesta 12.5 %
Correcto.
:::
:::si 8.3
Ese es el observado, 3 de 36.
:::
:::si 13.9
Agregaste dos síes sin agregar los cuatro casos al total.
:::
:::pista
$(3+2)/(36+4)$.
:::
:::solución
$5/40=12.5$ %. Es el centro del intervalo, no la estimación: en el informe va 8.3 %.
:::
### Porcentaje bajo en una encuesta
En una encuesta por conglomerados con 800 entrevistas y efecto de diseño 2, un resultado sale 1.5 %. ¿Cómo se calcula el intervalo?
:::opciones
- Wilson o una versión en escala logística, con la muestra efectiva de 400 :: Correcto. El porcentaje extremo pide un intervalo que no sea parejo, y el diseño reduce la muestra que cuenta.
- La fórmula usual con 800 :: Falla dos veces: ignora el diseño y supone un margen parejo.
- No se puede calcular :: Se puede. Es ancho, y conviene decirlo.
:::
:::pista
800 entrevistas que valen como cuántas.
:::
:::solución
La muestra efectiva es $800/2=400$. Con ella, Wilson va de 0.7 % a 3.2 %. En R, `svyciprop` hace la versión logística con el diseño completo.
:::

## Cuándo no vale
- **Con muchos casos y un porcentaje entre 20 y 80,** las dos fórmulas dan casi lo mismo. La usual es más fácil de explicar.
- **En una muestra compleja,** la $n$ de la fórmula es la efectiva.
- **No sirve para comparar dos porcentajes** mirando si se tocan. Se calcula el intervalo de la diferencia: [[dos-proporciones|dos proporciones]].
- **Si no apareció ningún caso** basta una regla más simple: [[ningun-caso]].

## En R
```r
prop.test(2, 20, correct = FALSE)$conf.int    # 0.028 0.301
prop.test(0, 20, correct = FALSE)$conf.int    # 0 0.161
prop.test(0, 50, correct = FALSE)$conf.int    # 0 0.071
prop.test(6, 400, correct = FALSE)$conf.int   # 0.007 0.032
```

## Para el informe
"El 10 % de los centros visitados (2 de 20) no tenía vacunas. Con tan pocos casos, el porcentaje real puede estar entre 3 % y 30 % (intervalo de Wilson al 95 %)."

## Dónde leerlo
<a href="https://repository.upenn.edu/handle/20.500.14332/47517" target="_blank" rel="noreferrer">Brown, Cai y DasGupta (2001)</a>, en inglés: comparan los intervalos de una proporción y recomiendan el de Wilson cuando hay pocos casos.
