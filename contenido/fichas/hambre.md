---
en: food insecurity experience scale, FIES
simbolos: [f, p]
alias: [inseguridad alimentaria, FIES, escala de experiencia de inseguridad alimentaria, ELCSA, hambre, seguridad alimentaria, food insecurity]
preguntas: ["¿Cómo mido el hambre en una encuesta?", "¿Qué significa inseguridad alimentaria moderada?", "¿Puedo elegir beneficiarios con la FIES?"]
respuesta: "Son ocho preguntas de sí o no sobre lo que pasó en casa por falta de dinero para comer. Juntas ubican a cada persona en una escala de gravedad."
formula: |
  $$\text{prevalencia}=\sum_{r=0}^{8}\n{1}{f_r}\,\n{2}{p_r}$$
  1 abajo | qué parte contestó que sí a $r$ preguntas
  2 arriba | probabilidad de pasar el umbral con ese puntaje
  lee | para cada puntaje, la gente que lo tiene por la probabilidad de estar sobre el umbral. Y se suma.
figura: hambre
confunde:
  - [respuesta-item, "**\"Contestó que sí a cuatro, así que tiene inseguridad moderada seguro.\"** Es falso. El puntaje es una medida con ruido, y quien está cerca del umbral puede caer a cualquier lado. Por eso se usa una probabilidad. El modelo de fondo es el de Rasch, de la ficha con la que se confunde."]
---
## La idea
Preguntar "¿pasó hambre?" da un sí o un no, y la falta de comida tiene grados. Las preguntas de la escala van de lo más leve a lo más grave:

1. Se preocupó por no tener qué comer.
1. No pudo comer sano.
1. Comió casi siempre lo mismo.
1. Se saltó una comida.
1. Comió menos de lo que debía.
1. Se quedó sin alimentos.
1. Tuvo hambre y no comió.
1. Pasó un día entero sin comer.

Todas dicen **"por falta de dinero u otros recursos"**. Sin eso, quien está a dieta contesta que sí.

**De las respuestas a la escala.** Se cuenta cuántas veces dijo que sí: de 0 a 8. El [[respuesta-item|modelo de Rasch]] ubica las preguntas según lo raras que son, y comprueba que funcionen juntas. Después cada puntaje se convierte en una probabilidad de estar por encima de un umbral.

**Dos umbrales, iguales para todos los países:**

- **Moderada o grave:** desde lo que marca "comió menos de lo que debía".
- **Grave:** desde lo que marca "un día entero sin comer".

El período es de 12 meses para no depender de la cosecha. En una emergencia se usan 30 días.

## Un ejemplo resuelto
Son datos y probabilidades inventados. En una encuesta:

| Síes | Parte de la gente | Probabilidad de moderada o grave |
|--:|--:|--:|
| 0 y 1 | 62 % | 0 |
| 2 | 8 % | 0.02 |
| 3 | 7 % | 0.15 |
| 4 | 6 % | 0.55 |
| 5 | 5 % | 0.85 |
| 6 | 5 % | 0.97 |
| 7 y 8 | 7 % | 1 |

:::anota
$$\n{1}{0.0016+0.0105}+0.033+0.0425+0.0485+\n{2}{0.07}=0.206$$
1 abajo | pocos de los que dijeron 2 o 3
2 arriba | todos los de 7 y 8
:::
**El 20.6 % tiene inseguridad moderada o grave.** Con la regla rápida de "cuatro o más" saldría 23 %. La rápida sirve para mirar un grupo. Para comparar con otro país se usa la probabilidad.

## Problemas
### Prevalencia con probabilidades
De 100 personas, 60 tienen un puntaje con probabilidad 0, 30 uno con 0.5 y 10 uno con 1. ¿Qué porcentaje tiene inseguridad moderada o grave?
:::respuesta 25 %
Correcto.
:::
:::si 40
Contaste enteros a los 30 del medio. Con probabilidad 0.5, la mitad de ellos pasa el umbral.
:::
:::si 10
Contaste solo a los seguros. La mitad de los 30 también pasa.
:::
:::pista
Multiplica cada grupo por su probabilidad.
:::
:::solución
$$60\cdot0+30\cdot0.5+10\cdot1=25$$
:::
### Elección de beneficiarios
Una ONG quiere aplicar las ocho preguntas casa por casa y dar canastas a quien saque 7 u 8. ¿Qué le dices?
:::opciones
- Que la escala mide a un grupo y no conviene para elegir hogares :: Correcto. En cuanto se sepa que decir que sí da una canasta, las respuestas cambian. La propia FAO lo desaconseja.
- Que use 4 o más, para no dejar a nadie fuera :: Cambia el corte y el problema sigue: la respuesta tendría premio.
- Que está bien, porque la escala está validada :: Está validada para estimar porcentajes en una población.
:::
:::pista
¿Qué contestarías si supieras que hay una canasta?
:::
:::solución
La primera. La escala sirve para saber en qué distritos hay más necesidad, y ahí se elige con otra información.
:::

## Cuándo no vale
- **Una pregunta suelta no es la escala.** Publicar solo "se saltó una comida" pierde lo que las ocho dicen juntas.
- **La traducción mueve las preguntas.** En algunos países una resulta más grave o más leve que en el resto. El modelo lo muestra, y esa pregunta se deja fuera al comparar.
- **No mide nutrición.** Quien contesta que no a todo puede comer mal, y la escala no ve la anemia ni la [[talla-edad|talla para la edad]].
- **Es distinta de la subalimentación** que publica la FAO, que sale de cuánta comida hay en el país.
- **Si la persona cree que habrá ayuda,** contesta más veces que sí. Se le aclara antes de empezar.

## En R
```r
f <- c(.50, .12, .08, .07, .06, .05, .05, .04, .03)     # de 0 a 8
p <- c(0, 0, .02, .15, .55, .85, .97, 1, 1)
round(c(prevalencia = sum(f * p), cuatro_o_mas = sum(f[5:9])), 3)   # 0.206 y 0.23
# El paquete RM.weights, de la FAO, estima las p a partir de las respuestas
```

## Para el informe
:::anota
"El {1:20.6 % de las personas tuvo inseguridad alimentaria moderada o grave en los últimos 12 meses}, medida con la escala FIES. {2:Se refiere al acceso a los alimentos y no al estado nutricional}."
1 arriba | nivel, período y escala
2 abajo | lo que no mide
:::

## Dónde leerlo
- <a href="https://www.fao.org/measuring-hunger/access-to-food/frequently-asked-questions/en" target="_blank" rel="noreferrer">FAO, preguntas frecuentes sobre la FIES</a>, en inglés. Los umbrales, los períodos y para qué no sirve.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8059488" target="_blank" rel="noreferrer">Una validación en 19 países árabes (2021)</a>, abierta y en inglés. Muestra cómo se revisa cada pregunta.
