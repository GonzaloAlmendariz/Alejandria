---
en: what works, information and community monitoring, comparing two studies
simbolos: ["z"]
alias: [qué funciona al informar, información a ciudadanos, vigilancia ciudadana, rendición de cuentas, empujones, réplica de un estudio, comparar dos estudios, nudges, community monitoring, accountability, replication]
preguntas: ["¿Basta con informar a la gente?", "Un estudio dio un efecto enorme y otro nada, ¿a cuál le creo?", "¿Cómo comparo dos estudios?"]
respuesta: "Informar por sí solo suele lograr poco. Cuando un estudio da mucho y otro nada, se calcula si la diferencia entre ellos pasa de lo que haría el azar."
formula: |
  $$z=\frac{\n{1}{\hat\theta_1-\hat\theta_2}}{\n{2}{\sqrt{\text{EE}_1^2+\text{EE}_2^2}}}$$
  1 arriba | lo que difieren
  2 abajo | lo que diferirían solo por azar
  lee | la diferencia entre los dos efectos, dividida entre la raíz de la suma de sus errores estándar al cuadrado.
figura: funciona-informar
confunde:
  - [heterogeneidad, "Allí se comparan muchos estudios a la vez. Con dos se usa esta cuenta."]
  - [no-es-no, "**\"Uno salió significativo y el otro no: los resultados se contradicen.\"** Es falso. Pueden diferir muy poco. Hay que probar la diferencia entre los dos."]
---
## La idea
Contarle a la gente sus derechos o darle los resultados de su escuela es barato y se propone siempre. **¿Basta con eso?** Tres casos ayudan a responder.

**Las reuniones de vecinos y el centro de salud, en Uganda.** Un estudio con 50 comunidades reunió a vecinos y personal para revisar cómo iba el servicio. La muerte de niños pequeños bajó 33 %. Años después otro equipo lo repitió con 376 centros. La atención mejoró un poco. **La mortalidad no cambió de forma clara**, tampoco el uso del servicio.

**Los empujones de las revistas y los de las oficinas.** En los experimentos publicados en revistas, un cambio chico en un mensaje o un trámite subió la conducta buscada 8.7 puntos en promedio. En 126 experimentos hechos por dos oficinas de gobierno, con más de 23 millones de personas, 1.4 puntos. Parte de la distancia viene de que las revistas publican sobre todo lo que [[sesgo-publicacion|salió bien]].

**La charla que funcionó en un lugar.** "Expande tu mente" subió matemática en Áncash. En Lima, nada.

- $\hat\theta_1,\;\hat\theta_2$ | **El efecto de cada estudio,** en las mismas unidades. |
- $\text{EE}_1,\;\text{EE}_2$ | **Sus errores estándar.** |
- $z$ | **Cuántos errores estándar los separan.** Más de 1.96 es difícil de explicar por azar. |

## Un ejemplo resuelto
El primer estudio dio 8 puntos con error estándar de 3. La repetición, 1 punto con error de 2. Cifras inventadas.
:::anota
$$\frac{\n{1}{8-1}}{\n{2}{\sqrt{3^2+2^2}}}=\frac{7}{3.61}=\n{3}{1.94}$$
1 arriba | difieren 7 puntos
2 abajo | los dos tienen error
3 arriba | en el borde
:::
El primero era significativo y el segundo no. Aun así, **la diferencia entre ellos queda justo en el borde**: no se puede afirmar que el programa funcione distinto en cada lugar.

**A cuál creerle.** Con lo que hay, a los dos, cada uno según su precisión. El [[metaanalisis|promedio ponderado]] da 3.2 puntos. Si el primero se publicó por su resultado llamativo, lo más probable es que esté [[efecto-inflado|inflado]].

**Qué suele ayudar cuando informar no alcanza:** que alguien con autoridad reciba el dato, que la persona sepa qué hacer con él y que hacerlo sea fácil.

## Problemas
### ¿Difieren de verdad?
Un piloto dio 10 puntos con error estándar de 4. La réplica, 2 puntos con error de 3. ¿Cuánto vale $z$?
:::respuesta 1.6
Correcto. No pasa de 1.96: la diferencia puede ser azar.
:::
:::si 1.14
Sumaste los errores. Se suman sus cuadrados y después se saca la raíz.
:::
:::si 2
Dividiste solo entre el error del piloto. La réplica también tiene error.
:::
:::si 2.5
Es el $z$ del piloto contra cero, no contra la réplica.
:::
:::pista
$\sqrt{16+9}$.
:::
:::solución
$(10-2)/5=1.6$.
:::
### La campaña informativa
Un municipio quiere que más gente pague el arbitrio y propone volantes que explican en qué se usa. ¿Qué efecto es razonable esperar?
:::opciones
- Un punto o dos, y conviene probarlo con un sorteo :: Correcto. Es lo que lograron en promedio cambios parecidos hechos por gobiernos. Como cuesta poco, puede valer la pena.
- Cerca de nueve puntos, como en los artículos :: Ese promedio viene de estudios chicos y elegidos por su resultado.
- Ninguno :: En promedio, estos cambios sí movieron la conducta, aunque poco.
:::
:::pista
¿Quién hizo los estudios más parecidos a este caso?
:::
:::solución
La primera.
:::
### Dos regiones
El informe dice: "Funcionó en el norte (efecto 5, $p=0.03$) y no en el sur (efecto 4, $p=0.12$)". ¿Qué corriges?
:::opciones
- Los dos efectos son casi iguales: no hay base para decir que difieren :: Correcto. Se prueba la diferencia, de 1 punto, y no cada región por su lado.
- Nada, porque 0.12 es mayor que 0.05 :: Eso dice que en el sur no se descarta el cero. Tampoco se descarta el 5.
- Hay que quitar el sur del informe :: Se perdería la mitad de los datos y se escondería un resultado.
:::
:::pista
¿Cuánto difieren los dos efectos?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La repetición casi nunca es idéntica.** En Uganda, la segunda vez los niños ya morían la mitad que en la primera: había menos que mejorar.
- **Los estudios deben ser independientes** y medir lo mismo en la misma unidad.
- **Con errores grandes, $z$ casi nunca pasa de 1.96.** Que no difieran de forma clara no prueba que sean iguales.
- **Si se miran muchos pares de lugares,** alguno diferirá por azar: ve [[muchas|comparaciones múltiples]].

## Para el informe
:::anota
"El primer estudio halló una mejora de 8 puntos y su repetición, de 1. {1:La diferencia entre ambos podría deberse al azar}. {2:Juntos indican unos 3 puntos}. {3:Conviene planear con esa cifra, no con la primera}."
1 arriba | los dos no se contradicen
2 abajo | la mejor estimación
3 abajo | la que se usa para decidir
:::

## Dónde leerlo
- Raffler, Posner y Parkerson, <a href="https://poverty-action.org/sites/default/files/publications/The%20Weakness%20of%20Bottom-Up%20Accountability.pdf" target="_blank" rel="noreferrer">The Weakness of Bottom-Up Accountability</a>, en inglés. Es la repetición con 376 centros y compara sus resultados con los del primer estudio.
- DellaVigna y Linos, 2020, <a href="https://www.nber.org/papers/w27594" target="_blank" rel="noreferrer">RCTs to Scale</a>, en inglés. Compara los experimentos de revistas con los de dos oficinas de gobierno. Se leyó el resumen.
