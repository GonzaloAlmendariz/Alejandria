---
orden: 32
titulo: Revisión de un programa en marcha
preguntas: ["¿Por qué mi programa no avanza?", "¿Cómo evalúo la ejecución de un programa?", "¿Cómo encuentro dónde se traba un servicio?"]
---
Cuando un programa no da resultados hay dos explicaciones: la idea no sirve o no se hizo como se pensó. Antes de culpar a la idea se revisa la ejecución, que es más rápida y barata de corregir.

## Camino de una persona
Se sigue a una persona real desde que se entera hasta que recibe el servicio completo. Se anota cada paso, quién lo hace, cuánto espera y dónde se puede ir. Con cinco o seis recorridos ya se repiten los problemas: [[camino-usuario|recorrido de un usuario]].

## Cuántas quedan en cada paso
Se ponen números a ese camino. En el ejemplo, inventado, se ve dónde se pierde la gente:

| Paso | Personas | Siguen, del paso anterior |
|:--|--:|--:|
| Tienen derecho | 1000 | |
| Se enteran | 800 | 80 % |
| Se inscriben | 600 | 75 % |
| Van a la primera sesión | 240 | 40 % |
| Terminan | 180 | 75 % |

La mayor pérdida está entre inscribirse y la primera sesión. Mejorar la difusión no arreglaría eso. Terminan 18 de cada 100 con derecho.

## Motivo de la pérdida
En ese paso se busca la causa con visitas y entrevistas, también a quienes se fueron. Puede ser falta de personal ([[cuello-botella|cuello de botella]]), espera ([[colas|espera y ocupación]]), un [[costo-tramite|trámite]] pesado o algo que la persona no puede o no quiere hacer ([[barreras-conducta|barreras de una conducta]]).

Se compara también entre locales. Si uno pierde menos gente, se averigua qué hace distinto, con el cuidado que explica [[comparar-centros|comparación entre centros]].

## Prueba del arreglo
Se cambia una sola cosa, en pocos lugares y por pocas semanas, y se mira ese mismo paso: [[ciclo-mejora|ciclos de mejora]]. Si hay muchos inscritos se puede sortear quién recibe el cambio primero: [[prueba-rapida|pruebas rápidas]].

## Informe
Se dice qué parte se cumplió, dónde se pierde la gente, por qué y qué se probó. No se concluye nada sobre el impacto: para eso hace falta que el programa llegue primero.

:::copia
De cada 100 personas con derecho, [número] completan el programa. La mayor pérdida ocurre entre [paso] y [paso], donde sigue solo el [porcentaje]. Las causas más repetidas fueron [causa] y [causa]. Recomendamos probar [cambio] en [lugares] durante [semanas] y medir [ese mismo paso] antes de extenderlo.
:::
