---
en: clustering coefficient, triadic closure, weak ties
simbolos: []
alias: [coeficiente de agrupamiento, clustering coefficient, transitividad, cierre triádico, triadic closure, lazos débiles, vínculos débiles, weak ties, triángulos en una red, capital social]
preguntas: ["¿Mis contactos se conocen entre ellos?", "¿Por qué ayudan más los conocidos que los amigos para encontrar trabajo?"]
respuesta: "Es la parte de las parejas de contactos que también se tratan entre sí. Alta significa un grupo cerrado y con confianza; baja, contactos que abren puertas a otros grupos."
formula: |
  $$\frac{\n{1}{6}}{\n{2}{11}}=\n{3}{55\,\%}$$
  1 arriba | parejas de contactos que se tratan
  2 abajo | todas las parejas de contactos
  3 arriba | la parte cerrada de la red
  lee | seis entre once da cincuenta y cinco por ciento.
figura: contactos-comun
confunde:
  - [densidad-red, "Mira todas las parejas de la red. Aquí, solo las que tienen un contacto en común."]
  - [parecido-red, "Mira si los contactos se parecen. Aquí, si se tratan entre ellos."]
---
## La idea
Carla trata con Ana y con Beto. ¿Ana y Beto se tratan? Si la respuesta es sí en casi todos los casos, la red está hecha de **grupos cerrados.** Si es no, la gente se conecta con mundos distintos.

Cada pareja de contactos de una misma persona forma un ángulo. Se cuenta qué parte de los ángulos se cierra en triángulo.

**Lo cerrado y lo abierto sirven para cosas distintas:**

| | Contactos que se tratan | Contactos que no se tratan |
|:--|:--|:--|
| Da | Confianza, ayuda, control de quien incumple | Noticias, empleos e ideas de otros grupos |
| Riesgo | Todos saben lo mismo | Nadie responde por nadie |

**Por eso los conocidos traen noticias.** Tus amigos cercanos se tratan entre ellos y se enteran de lo mismo que tú. Un conocido del trabajo anterior vive en otro grupo. Los vínculos que unen grupos distintos casi siempre son débiles: si fueran fuertes, los dos lados ya habrían terminado conociéndose.

## Un ejemplo resuelto
Ana, Beto y Carla se tratan entre ellos. Edu, Fina y Gus, también. Dina trata con Carla y con Edu. Son datos inventados.

| Persona | Contactos | Parejas de contactos | Se tratan |
|:--|--:|--:|--:|
| Ana, Beto, Fina, Gus | 2 cada una | 1 cada una | 1 cada una |
| Carla, Edu | 3 cada una | 3 cada una | 1 cada una |
| Dina | 2 | 1 | 0 |
| **Total** | | **11** | **6** |

:::anota
$$\frac{\n{1}{4+2+0}}{\n{2}{4+6+1}}=55\,\%$$
1 arriba | parejas que se tratan
2 abajo | parejas que podrían tratarse
:::

La densidad es 38 %. **Tener un contacto en común sube la probabilidad de tratarse** de 38 % a 55 %. Casi todas las redes de personas reales muestran una diferencia así, y suele ser mucho más grande.

A Dina le sale cero: sus dos contactos no se tratan. Es su debilidad, porque nadie la reemplaza, y su ventaja, porque se entera de lo que pasa en las dos oficinas.

## Problemas
### Agrupamiento de una persona
Rosa tiene 5 contactos. Entre ellos hay 4 parejas que se tratan. ¿Qué porcentaje de las parejas de sus contactos se trata?
:::respuesta 40 %
Correcto.
:::
:::si 80
Dividiste entre 5 contactos. Se divide entre las parejas que forman.
:::
:::si 20
Dividiste entre $5\cdot4=20$. Cada pareja se cuenta una vez.
:::
:::pista
Cinco contactos forman $5\cdot4/2$ parejas.
:::
:::solución
$4/10=40\,\%$.
:::
### Triángulos
Una red tiene 30 ángulos, es decir, parejas con un contacto en común, y 5 triángulos. ¿Qué porcentaje de los ángulos está cerrado?
:::respuesta 50 %
Correcto.
:::
:::si 16.7
Cada triángulo cierra tres ángulos, uno en cada persona.
:::
:::pista
¿Cuántos ángulos tiene un triángulo?
:::
:::solución
$3\cdot5/30=50\,\%$.
:::
### Para qué programa
Un fondo presta dinero a grupos de vecinas que responden unas por otras. ¿Qué red le conviene?
:::opciones
- Una con muchos contactos en común :: Correcto. Si alguien no paga, las demás se enteran y pueden actuar.
- Una con contactos en barrios distintos :: Sirve para encontrar clientes o empleo, no para responder en grupo.
- Da igual, importa la densidad del barrio :: Un barrio poco denso puede tener grupos muy cerrados.
:::
:::pista
¿Qué hace que alguien cumpla con el grupo?
:::
:::solución
Los contactos en común permiten que la palabra de cada una se conozca. Para conseguir clientes nuevos, el mismo grupo necesitaría lo contrario.
:::

## Cuándo no vale
- **Si el vínculo es "van a la misma reunión",** los triángulos salen solos: todos los asistentes quedan unidos con todos. No dice nada sobre confianza.
- **Hay dos versiones:** la de toda la red, 55 %, y el promedio de cada persona, que aquí es 67 %. Se dice cuál se usó.
- **Una persona con un solo contacto** no tiene parejas. Los programas la dejan fuera o le ponen cero.
- **Agrupamiento alto no prueba confianza.** Se pregunta por ella.

## En R
```r
library(igraph)
g <- make_graph(~ Ana-Beto, Ana-Carla, Beto-Carla, Carla-Dina, Dina-Edu, Edu-Fina, Edu-Gus, Fina-Gus)
transitivity(g)                                      # 0.55
transitivity(g, type = "local")                      # Carla 0.33, Dina 0
transitivity(g, type = "average")                    # 0.67
```

## Para el informe
"Cuando dos personas tienen un contacto en común, se tratan en 6 de 11 casos. Las dos oficinas funcionan como grupos cerrados, unidos por una sola persona."

## Dónde leerlo
<a href="https://www.cs.cornell.edu/home/kleinber/networks-book/networks-book-ch03.pdf" target="_blank" rel="noreferrer">Easley y Kleinberg</a> muestran por qué los vínculos que unen grupos suelen ser débiles, y lo revisan con millones de llamadas de teléfono. En inglés.
