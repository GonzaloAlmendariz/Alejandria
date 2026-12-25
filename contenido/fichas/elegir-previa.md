---
en: prior choice, weakly informative prior, prior sensitivity
simbolos: ["a + b"]
alias: [elección de la previa, previa informativa, previa débil, previa plana, análisis de sensibilidad a la previa, prior débil, distribución no informativa, weakly informative prior]
preguntas: ["¿Qué previa uso si no sé nada?", "¿Cómo justifico la previa ante un cliente?"]
respuesta: "La previa dice cuánto valía la información anterior. Se traduce a entrevistas, se justifica y se muestra qué pasa al cambiarla."
formula: |
  $$a+b=\frac{\n{1}{m(1-m)}}{\n{2}{s^2}}-1$$
  1 arriba | tu mejor apuesta, $m$, como proporción
  2 abajo | cuánto dudas de ella, al cuadrado
  lee | el valor en entrevistas es m por uno menos m, entre la duda al cuadrado, menos uno.
figura: elegir-previa
confunde:
  - [conjugados, "**\"Una previa plana no supone nada.\"** Es falso: con Beta(1, 1) crees que 1 % es tan probable como 50 %. Para casi cualquier pregunta ya sabes más que eso, y con pocos datos se nota."]
---
## La idea
Con muchos datos, la previa casi no importa. Con pocos, decide. Tres maneras de elegirla:
- **Plana.** Todos los valores pesan igual. Sirve de referencia.
- **Débil.** Descarta lo absurdo y deja abierto lo demás: un programa que sube la nota 40 puntos de 20 no existe.
- **Informativa.** Usa un estudio anterior o a gente que conoce el tema. Exige decir de dónde sale.

**Para saber cuánto pesa, se pasa a entrevistas.** Dices tu mejor apuesta $m$ y tu duda $s$, como si fuera un error estándar. La fórmula da $a+b$, y $a=m(a+b)$.

**Dos comprobaciones antes de ver los datos:**
1. **¿Qué datos produce?** Se simulan encuestas con la previa. Si salen resultados que nadie creería, está mal.
1. **¿Deja algo en cero?** Un valor con probabilidad cero en la previa sigue en cero después, aunque un millón de entrevistas digan lo contrario.

**Y una después:** repetir la cuenta con otras previas razonables. Si la conclusión cambia, lo que estás informando es tu previa.

## Un ejemplo resuelto
Una especialista cree que el 30 % conoce el programa, "con una duda de unos 5 puntos".
:::anota
$$a+b=\frac{\n{1}{0.30\cdot0.70}}{0.05^2}-1=\n{2}{83}$$
1 arriba | $0.21$
2 abajo | su opinión vale 83 entrevistas
:::

Sería Beta(24.9, 58.1), que va de 21 % a 40 %. Es mucho peso para una opinión. Si tu encuesta tiene 80 casos, la mitad del resultado sería de ella. Se le puede preguntar: "¿Te sorprendería un 45 %?". Si dice que no tanto, su duda era mayor.

**Con tres previas y un dato de 60 %:**

| Previa | Con 20 entrevistas | Con 2000 |
|:--|--:|--:|
| Beta(1, 1), plana | 59.1 % | 60.0 % |
| Beta(10, 10), cerca de la mitad | 55.0 % | 59.9 % |
| Beta(2, 18), cerca de 10 % | 35.0 % | 59.5 % |

Con 2000 da igual quién tenía razón. Con 20, el resultado va de 35 a 59.

## Problemas
### Valor en entrevistas
Un estudio anterior dio 20 % y le das una duda de 4 puntos. ¿A cuántas entrevistas equivale?
:::respuesta 99
Correcto.
:::
:::si 100
Falta restar 1.
:::
:::pista
$0.20\times0.80/0.04^2$.
:::
:::solución
$0.16/0.0016-1=99$. Si ese estudio tenía 400 entrevistas, le estás dando la cuarta parte de su peso: una forma de decir que es viejo o de otro lugar.
:::
### Resultado con una previa fuerte
La previa es Beta(2, 18) y 12 de 20 personas dicen que sí. ¿Cuál es el promedio después, en porcentaje?
:::respuesta 35 %
Correcto.
:::
:::si 60
Eso dicen solo los datos nuevos.
:::
:::pista
Beta(14, 26).
:::
:::solución
$14/40=35\,\%$. La mitad del peso es de la previa. Un cliente debería saberlo.
:::
### Previa que excluye valores
Un analista usa una previa que solo admite efectos positivos, "porque el programa no puede hacer daño". Los datos muestran un efecto negativo claro. ¿Qué dirá su resultado?
:::opciones
- Un efecto positivo chico: lo negativo tenía probabilidad cero :: Correcto. Ningún dato puede sacarlo de ahí.
- Un efecto negativo, porque los datos mandan :: Mandan entre los valores que la previa dejó entrar.
- Dará un error :: El cálculo sale sin ningún aviso, y ese es el riesgo.
:::
:::pista
Cero por cualquier número.
:::
:::solución
Solo se excluye lo imposible de verdad, como una proporción mayor que 1. Lo poco creíble recibe poca probabilidad, no cero.
:::

## Cuándo no vale
- **Elegirla después de ver el resultado** para que salga algo más convincente. Se escribe antes.
- **"Es la que trae el programa"** no es una justificación. Se dice cuál es y por qué sirve aquí.
- **Una previa plana en una escala no lo es en otra.** Plana para una proporción no es plana para sus momios.
- **Si nadie acepta la previa,** el resultado no convence a nadie. Conviene mostrar también el de la previa plana.

## En R
```r
m <- 0.30; s <- 0.05; v <- m * (1 - m) / s^2 - 1
c(v, a = m * v, b = (1 - m) * v)                             # 83, 24.9 y 58.1
qbeta(c(.025, .975), m * v, (1 - m) * v)                     # 0.21 0.40
for (n in c(20, 2000)) print(round(100 * (c(1, 10, 2) + .6 * n) / (c(2, 20, 20) + n), 1))
```

## Para el informe
"Se partió de una previa Beta(15, 35), que da a la encuesta de 2023 el peso de 50 entrevistas. Con una previa plana, el resultado pasa de 37.5 % a 40.1 %, y la conclusión es la misma."

## Dónde leerlo
<a href="https://www.bayesrulesbook.com/chapter-4" target="_blank" rel="noreferrer">Bayes Rules!, capítulo 4</a>, de Johnson, Ott y Dogucu, en inglés: previas fuertes y débiles, cuánto pesan los datos y qué pasa con lo que se deja en cero. Sobre mirar qué datos produce una previa, <a href="https://arxiv.org/pdf/1708.07487.pdf" target="_blank" rel="noreferrer">este artículo de Gelman, Simpson y Betancourt</a>.
