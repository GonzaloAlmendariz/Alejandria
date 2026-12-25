---
en: segment profiling
simbolos: []
alias: [perfil de segmentos, perfilar segmentos, segment profile, segmentación de mercado, market segmentation, variables marcadoras, marker variables, describir clusters, índice de afinidad]
preguntas: ["Ya tengo los grupos. ¿Cómo los presento?", "¿Cómo le pongo nombre a un segmento?"]
respuesta: "Cada grupo se describe por lo que lo separa del total, no por todo lo que tiene. Bastan su tamaño, dos o tres rasgos y qué se haría con él."
formula: |
  $$\frac{\n{1}{70\,\%}}{\n{2}{47\,\%}}\cdot100=149$$
  1 arriba | usa banca por teléfono, en el segmento
  2 abajo | en toda la población
  lee | setenta entre cuarenta y siete, por cien: ciento cuarenta y nueve.
figura: describir-grupos
confunde:
  - [k-medias, "Esa ficha forma los grupos. Esta los convierte en algo que alguien pueda usar."]
  - [muchas, "**\"Todas las diferencias entre segmentos salen significativas.\"** Por supuesto: los grupos se armaron para ser distintos en esas preguntas. La prueba no dice nada."]
---
## La idea
Seis segmentos y veinte preguntas son 120 porcentajes. En una tabla nadie los lee. **La descripción de un grupo es lo que lo aparta del total.** Lo demás sobra.

**Los pasos:**
1. **Tamaño.** Con pesos: qué parte de la población es.
2. **Rasgos marcados.** Las preguntas donde el grupo se aleja bastante del total. Dos cortes que se usan: 25 puntos, o la mitad del valor del total.
3. **Quiénes son.** Edad, zona, nivel educativo, que no se usaron para formar los grupos.
4. **Nombre.** Corto, que describa lo que hacen y no los juzgue. "Pagan por teléfono", y no "los modernos".
5. **Qué se haría distinto** con cada uno. Si no hay nada, ese grupo no hace falta.

**El índice** compara con el total: 100 es igual, 150 es una vez y media. Es cómodo y engaña con porcentajes chicos: pasar de 2 a 4 % da un índice de 200.

## Un ejemplo resuelto
Tres segmentos de clientes, datos inventados:

| | Digitales | Mixtos | De ventanilla | Total |
|:--|--:|--:|--:|--:|
| Tamaño | 40 % | 35 % | 25 % | 100 % |
| Usa banca por teléfono | 70 % | 40 % | 20 % | 47 % |
| Vive en zona rural | 10 % | 30 % | 64 % | 30.5 % |
| Confía en el banco | 55 % | 52 % | 57 % | 54.5 % |

:::anota
$$\n{1}{0.40\cdot70}+0.35\cdot40+0.25\cdot20=\n{2}{47}$$
1 arriba | tamaño por porcentaje
2 abajo | tiene que dar el total: sirve de control
:::

- **De ventanilla:** 64 % vive en zona rural, 33 puntos más que el total. Es su rasgo principal.
- **Digitales:** solo 10 % es rural, y 70 % usa el teléfono.
- **Mixtos:** no tienen ningún rasgo marcado. Se dice así.
- **La confianza** no separa a nadie. Se menciona una vez, para todos.

**Para reconocer a un cliente nuevo** no hacen falta todas las preguntas. Con un [[bosque|árbol]] o un [[discriminante]] se buscan las tres o cuatro que bastan.

## Problemas
### Índice de un segmento
En un segmento, 36 % tiene un crédito. En el total, 24 %. ¿Cuánto vale el índice?
:::respuesta 150 0.5
Correcto.
:::
:::si 12
Esos son los puntos de diferencia.
:::
:::si 67
Está al revés: el segmento va arriba.
:::
:::pista
$100\cdot36/24$.
:::
:::solución
150: una vez y media el total.
:::
### Comprobar el total
Un segmento es el 60 % de la gente y 30 % de él ahorra. El otro es el 40 % y ahorra el 55 %. ¿Qué porcentaje ahorra en total?
:::respuesta 40 0.1 %
Correcto.
:::
:::si 42.5
Ese es el promedio simple. Los segmentos no son del mismo tamaño.
:::
:::si 85
Los porcentajes de dos grupos no se suman.
:::
:::pista
$0.6\cdot30+0.4\cdot55$.
:::
:::solución
$18+22=40\,\%$.
:::
### Todos contestan alto
Un segmento marca "muy importante" en las veinte preguntas. ¿Qué puede ser?
:::opciones
- Una manera de responder, más que un tipo de persona :: Correcto. Hay quien marca siempre lo mismo.
- El segmento más interesado de todos :: Es posible, y hay que descartarlo antes. No distingue nada.
- Un error de cálculo :: Los grupos están bien calculados sobre lo que se respondió.
:::
:::pista
¿En qué se diferencia ese grupo de alguien que contesta sin leer?
:::
:::solución
Se resta a cada persona su propio promedio antes de agrupar, y se revisa si el grupo desaparece. Ver [[respuestas-apuradas]].
:::

## Cuándo no vale
- **No se hacen pruebas de significancia** en las preguntas que formaron los grupos. En las demás sí, con cuidado.
- **Un segmento es un promedio.** No todos los de ventanilla son rurales: son 64 de cada 100.
- **No se cruza a una persona con un segmento** para decidir algo que la afecte, como negarle un crédito, sin revisar los errores: [[equidad-modelo]].
- **Con menos de unas 50 entrevistas** en un segmento, sus porcentajes tienen márgenes muy grandes.

## En R
```r
tam <- c(0.40, 0.35, 0.25)
telefono <- c(70, 40, 20); rural <- c(10, 30, 64)
c(sum(tam * telefono), sum(tam * rural))      # 47 y 30.5
round(100 * telefono / 47)                    # 149 85 43
round(rural - 30.5, 1)                        # -20.5 -0.5 33.5
```

## Para el informe
"Uno de cada cuatro clientes prefiere la ventanilla. El 64 % de este grupo vive en zona rural, frente al 31 % del total."

## Dónde leerlo
Dolnicar, Grün y Leisch muestran <a href="https://link.springer.com/chapter/10.1007/978-981-10-8818-6_8" target="_blank" rel="noreferrer">cómo dibujar el perfil de cada segmento</a> y calculan que leer una tabla de seis segmentos pide unas 420 comparaciones. Acceso abierto, en inglés.
