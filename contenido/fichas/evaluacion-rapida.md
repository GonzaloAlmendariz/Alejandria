---
en: rapid evaluation
simbolos: ["p", "n"]
alias: [evaluación rápida, evaluación formativa, ciclos rápidos, evaluación ejecutiva, estudio exprés, rapid evaluation, rapid cycle evaluation, formative evaluation]
preguntas: ["Tengo seis semanas y poco dinero, ¿qué se puede saber?", "¿Cuántas visitas hacen falta para encontrar un problema?"]
respuesta: "Con pocas semanas y pocas visitas se encuentran los problemas frecuentes y se corrigen. No alcanza para medir cuántos hay ni si el programa logra lo que busca."
formula: |
  $$P(\text{verlo})=1-(1-\n{1}{p})^{\n{2}{n}}$$
  1 abajo | en qué parte de los lugares pasa
  2 arriba | cuántos lugares visitas
  lee | uno menos la probabilidad de que no aparezca en ninguna de las visitas.
figura: evaluacion-rapida
confunde:
  - [prueba-rapida, "Esa compara dos versiones con un sorteo y muchos casos. Esta busca qué está fallando, con pocos casos bien mirados."]
  - [saturacion, "**\"Vi el problema en 3 de 10 visitas: afecta al 30 % de los centros.\"** Es falso que se sepa eso. Con diez visitas el dato real puede estar entre 7 y 65 %. La otra ficha usa la misma cuenta para decidir cuándo dejar de entrevistar."]
---
## La idea
El director de un programa tiene que decidir en dos meses si lo amplía. Una evaluación completa tomaría un año. En seis semanas se puede hacer algo útil, si se acuerda qué va a responder y qué no.

| Se puede responder | No se puede responder |
|:--|:--|
| ¿Qué se traba, y por qué? | ¿Cuánto mejoró la vida de la gente? |
| ¿Se entrega lo que se diseñó? | ¿A qué porcentaje exacto llega? |
| ¿Cuál de dos versiones se entiende mejor? | ¿Durará el efecto? |

**De dónde sale la rapidez.** De usar datos que ya existen, cuestionarios de pocos minutos, visitas de un día y análisis mientras se recoge. Se trabaja en ciclos de pocas semanas: mirar, corregir y volver a mirar.

**Por qué pocas visitas sirven para encontrar problemas.** Si algo falla en tres de cada diez centros, es muy difícil visitar diez y no verlo nunca. En cambio, para saber si falla en el 30 o en el 40 % harían falta cientos.

Un documento del BID calcula entre 10 000 y 100 000 dólares para estas evaluaciones, según los ciclos y los datos. En uno de sus casos, en Colombia, cada ciclo duró de seis a ocho semanas.

## Un ejemplo resuelto
Un programa de 200 centros de cuidado infantil. Hay tiempo para diez visitas, elegidas al azar. Cifras inventadas.

| El problema está en | Probabilidad de verlo al menos una vez |
|:--|--:|
| 30 % de los centros | 97 % |
| 10 % | 65 % |
| 2 % | 18 % |

:::anota
$$1-\n{1}{0.7}^{\n{2}{10}}=0.97$$
1 abajo | un centro sin el problema
2 arriba | las diez visitas
:::
Lo frecuente aparece. **Lo raro casi seguro se escapa**, aunque sea grave. Si preocupa algo raro y serio, como maltrato, no se confía en diez visitas: se revisan las quejas y se buscan los casos.

## Problemas
### Probabilidad de encontrarlo
La mitad de las oficinas no tiene formularios. Visitas 4 al azar. ¿Qué probabilidad hay de que lo veas en al menos una?
:::respuesta 0.9375 0.003
Correcto.
:::
:::si 0.0625
Esa es la probabilidad de no verlo en ninguna.
:::
:::si 2
Sumaste 0.5 cuatro veces. Una probabilidad no pasa de 1.
:::
:::pista
Calcula primero que las cuatro tengan formularios.
:::
:::solución
$1-0.5^4=1-0.0625=0.9375$.
:::
### Visitas que hacen falta
Un problema está en el 20 % de los centros. ¿Cuántas visitas necesitas para tener al menos 90 % de probabilidad de verlo? Dato: $0.8^{10}=0.107$ y $0.8^{11}=0.086$.
:::respuesta 11
Correcto.
:::
:::si 10
Con 10 llegas a 89.3 %. Falta una visita.
:::
:::si 5
Con 5 lo verías una vez en promedio, pero una de cada tres veces no aparecería.
:::
:::pista
Busca el primer número con $0.8^n$ menor que 0.10.
:::
:::solución
$1-0.086=0.914$ con 11 visitas.
:::
### Lo que se puede afirmar
Visitaste 10 centros al azar y en 6 faltaba personal. ¿Qué escribes?
:::opciones
- "En 6 de los 10 centros visitados faltaba personal. Es un problema extendido" :: Correcto. Dice lo que se vio, con su base.
- "En el 60 % de los centros falta personal" :: Con diez visitas, el dato real puede estar entre 26 y 88 %.
- "Faltan datos para decir algo" :: Sí se puede decir algo: si fuera raro, no habría aparecido seis veces.
:::
:::pista
¿Qué tan preciso es un porcentaje de diez casos?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La decisión depende del efecto.** Si lo que se pregunta es si funciona, se dice que esto no lo responde y se propone lo que sí.
- **Los centros los eligió el programa.** Mostrará los mejores. La cuenta supone que se eligieron al azar.
- **Nadie va a corregir nada.** Los ciclos rápidos sirven si hay alguien con poder para cambiar algo entre uno y otro.

## Para el informe
:::anota
"En seis semanas visitamos {1:10 centros elegidos al azar}. En 6 faltaba personal. {2:El estudio encuentra problemas frecuentes}. {3:No mide el efecto en los niños ni descarta problemas poco comunes}."
1 arriba | cuántos y cómo se eligieron
2 abajo | para qué sirve
3 abajo | lo que no se puede concluir
:::

## Dónde leerlo
- Banco Interamericano de Desarrollo, <a href="https://publications.iadb.org/publications/spanish/document/Evaluaciones-rapidas-para-el-diseno-y-mejora-de--programas-sociales.pdf" target="_blank" rel="noreferrer">Evaluaciones rápidas para el diseño y mejora de programas sociales</a>. En español, con casos, tiempos y costos.
