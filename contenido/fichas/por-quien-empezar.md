---
en: seeding, diffusion centrality
simbolos: []
alias: [semillas de difusión, seeding, líderes comunitarios, a quién capacitar primero, promotores, multiplicadores, embajadores de un programa, chismosos, difusión de información]
preguntas: ["¿A quién le cuento primero para que se entere todo el pueblo?", "¿Convienen los líderes o cualquiera?"]
respuesta: "Preguntarle a la gente quién difunde bien las noticias dio más resultado que elegir al azar o ir con las autoridades, y cuesta mucho menos que medir la red."
formula: |
  $$\n{1}{8.1}\;\text{y}\;\n{2}{11.7}$$
  1 arriba | llamadas por pueblo, con personas al azar
  2 abajo | con las personas que nombró la gente
  lee | ocho punto uno con el azar y once punto siete con los nombrados.
confunde:
  - [umbral-red, "Explica por qué algo se detiene. Aquí se compara por quién empezar."]
  - [amigos-amigos, "Llega a gente con muchos contactos. Aquí se pregunta directamente quién hace correr la voz."]
---
## La idea
Un programa puede hablar con cinco personas por pueblo y quiere que se enteren todas las demás. ¿Con quiénes?

| Manera | Cuesta | Punto débil |
|:--|:--|:--|
| Autoridades | Poco | La gente las respeta, y eso no quiere decir que hagan correr noticias |
| Al azar | Poco | Puede tocarle a quien no habla con nadie |
| Medir la red y elegir a los centrales | Muchísimo | Hay que encuestar a casi todos |
| **Preguntar:** "si quieres que todos se enteren de algo, ¿a quién se lo cuentas?" | Poco | Hay que preguntar a varias personas |

**La gente no conoce la red, y sí sabe de quién le llegan las noticias.** Con eso basta para señalar bien.

**Se probó con un sorteo.** En 213 pueblos del sur de la India se contó a unas pocas personas que había una rifa a la que se podía llamar gratis. El promedio de hogares que llamaron por pueblo fue de 8.1 si las personas eran al azar, de 6.9 si eran autoridades y de 11.7 si las había nombrado la gente. En un segundo estudio, con 521 pueblos y vacunas de niños, hubo cerca de la quinta parte más de vacunados con las personas nombradas que con personas al azar.

## Un ejemplo resuelto
Una región con 200 comunidades quiere que las familias lleven a sus hijos al control de salud. En un piloto con sorteo, 50 comunidades empezaron con las autoridades y 50 con personas nombradas por sus vecinos. Son datos inventados.

| | Autoridades | Nombradas |
|:--|--:|--:|
| Costo por comunidad, en soles | 100 | 160 |
| Niños que fueron, por comunidad | 20 | 26 |

:::anota
$$\frac{\n{1}{160-100}}{\n{2}{26-20}}=10$$
1 arriba | soles de más
2 abajo | niños de más
:::

**Cada niño adicional cuesta 10 soles.** Los 60 soles de más pagan las visitas para preguntar a unas quince familias por comunidad. Medir la red completa habría costado muchas veces eso.

## Problemas
### Ventaja en porcentaje
Con promotores al azar fueron 25 madres por comunidad. Con promotoras nombradas por los vecinos, 32. ¿Qué porcentaje más es?
:::respuesta 28 %
Correcto.
:::
:::si 7
Esas son las madres de más. Se pide el porcentaje sobre 25.
:::
:::si 21.9
Dividiste entre 32. Se compara con lo que había antes, 25.
:::
:::pista
$7/25$.
:::
:::solución
$7/25=28\,\%$.
:::
### Costo por persona adicional
Un plan cuesta 80 soles por pueblo y llega a 15 hogares. Otro cuesta 130 y llega a 25. ¿Cuántos soles cuesta cada hogar adicional?
:::respuesta 5 0.05
Correcto.
:::
:::si 5.2
Ese es el costo promedio del segundo plan, $130/25$. Se pide lo que cuesta cada hogar de más.
:::
:::si 50
Esa es la diferencia de costo. Falta dividirla entre los hogares de más.
:::
:::pista
$(130-80)/(25-15)$.
:::
:::solución
$50/10=5$ soles.
:::
### Qué se le pregunta a la gente
¿Qué pregunta encuentra a quien hace correr las noticias?
:::opciones
- "Si hay un evento y todos deben enterarse, ¿a quién se lo diría?" :: Correcto. Pregunta por el papel que se necesita.
- "¿Quién es la persona más importante del pueblo?" :: Señala autoridades. En el estudio de la rifa, dieron menos llamadas.
- "¿Cuántos amigos tiene usted?" :: Habla de quien responde, y muchos no lo saben.
:::
:::pista
¿Qué se quiere que haga esa persona?
:::
:::solución
Se pregunta a varias familias al azar y se elige a los nombres que más se repiten.
:::

## Cuándo no vale
- **Para una noticia, sí; para una conducta difícil, no se sabe.** Animarse puede exigir ver a varios cercanos: [[umbral-red]].
- **Los resultados son de la India.** En otro lugar se prueba antes en pocas comunidades, con sorteo.
- **Con pocos pueblos, el azar pesa mucho.** En el estudio de las vacunas, la ventaja apenas se distinguía de cero.
- **Quien difunde puede dejar fuera a un grupo** con el que no habla. Se revisa a quién nombran las familias más aisladas.

## En R
```r
(11.7 - 8.1) / 8.1                                   # 0.44
(160 - 100) / (26 - 20)                              # 10
nombres <- c("Rosa", "Julio", "Rosa", "Elsa", "Rosa", "Julio")
sort(table(nombres), decreasing = TRUE)              # Rosa 3, Julio 2, Elsa 1
```

## Para el informe
"En cada comunidad se preguntó a quince familias a quién acudirían para que todos se enteren de algo. Se capacitó a las personas más nombradas."

## Dónde leerlo
<a href="https://ar5iv.arxiv.org/html/1406.2293" target="_blank" rel="noreferrer">Banerjee, Chandrasekhar, Duflo y Jackson</a> cuentan los dos experimentos y por qué la gente acierta sin conocer la red. En inglés.
