---
en: focus group discussion
simbolos: [m, T, i, k, q]
alias: [grupo focal, focus group, grupo de discusión, sesión de grupo, moderador, moderadora, guía de discusión, FGD]
preguntas: ["¿Cuántas personas van en un grupo focal?", "¿Cuántos grupos focales hago?", "¿Cuántas preguntas alcanzo a hacer en una sesión?"]
respuesta: "Es una conversación moderada entre 6 y 12 personas sobre un tema. Lo que se estudia es cómo discuten, en qué coinciden y en qué no."
formula: |
  $$m=\frac{\n{1}{T-i}}{\n{2}{k}\cdot\n{3}{q}}$$
  1 arriba | minutos de la sesión, sin bienvenida ni cierre
  2 abajo | cuántas personas hay
  3 abajo | cuántas preguntas llevas
  lee | los minutos de conversación, repartidos entre las personas y las preguntas.
figura: grupos-focales
confunde:
  - [conglomerados, "**\"Ocho grupos de ocho son 64 encuestados.\"** Es falso. Dentro de un grupo cada persona contesta después de oír a las demás. La unidad es el grupo: son 8, no 64. En una muestra por conglomerados también se parecen los vecinos, pero cada uno contestó por separado."]
---
## La idea
Un grupo focal muestra algo que una entrevista no puede dar: qué dice la gente **delante de otros**, qué argumento convence y qué se calla. Conviene para comparar opiniones, probar un mensaje o entender un vocabulario. Para una historia personal o un tema que da vergüenza conviene una [[entrevista-profunda|entrevista]].

**Quiénes van juntos.** Personas con algo en común, para que hablen con confianza. No se mezcla a jefes con subordinados. En temas delicados se separan mujeres y hombres, o edades.

**Cuántos grupos.** Se hacen por lo menos **dos por cada tipo de persona**. Con uno solo no sabes si lo que oíste es del tipo o de esas ocho personas.

**Quiénes trabajan.** Una persona modera y otra toma nota de quién habla, quién asiente y quién se queda en silencio. Quien modera no debería ser alguien del programa.

**La guía** lleva pocas preguntas, abiertas. Esta es una sesión de 90 minutos:

| Momento | Minutos |
|:--|--:|
| Bienvenida, permiso para grabar y reglas | 10 |
| Una pregunta fácil, que contestan todos | 10 |
| De tres a cinco preguntas centrales | 60 |
| Repaso de lo dicho y cierre | 10 |

## Un ejemplo resuelto
Una sesión de 90 minutos con 8 personas trae 10 preguntas. La bienvenida y el cierre toman 20. ¿Cuánto puede hablar cada una en cada pregunta?
:::anota
$$m=\frac{90-20}{\n{1}{8\cdot10}}=\n{2}{0.88}\ \text{minutos}$$
1 abajo | 80 respuestas en 70 minutos
2 arriba | no alcanza ni para una idea
:::
Con ese tiempo sale una ronda de opiniones cortas, y nadie discute con nadie. Con 5 preguntas y 7 personas serían 2 minutos. Ya se puede conversar.

**Los grupos:** interesan mujeres y hombres, de zona urbana y rural. Son 4 tipos, y con dos grupos en cada uno, 8 sesiones.

## Problemas
### Tiempo por persona
Una sesión dura 100 minutos, y 10 se van en la bienvenida y el cierre. Hay 9 personas y 5 preguntas. ¿Cuántos minutos tiene cada persona en cada pregunta?
:::respuesta 2 minutos
Correcto.
:::
:::si 2.22
Te faltó descontar la bienvenida y el cierre.
:::
:::si 18
Esos son los minutos de cada pregunta para todo el grupo.
:::
:::pista
¿Cuántas respuestas hay que escuchar en total?
:::
:::solución
$$\frac{100-10}{9\cdot5}=\frac{90}{45}=2$$
:::
### Número de sesiones
Quieres comparar 3 regiones, y en cada una a docentes y a familias por separado. Harás dos grupos de cada tipo. ¿Cuántas sesiones son?
:::respuesta 12 0.4
Correcto.
:::
:::si 6
Esos son los tipos. Con un grupo de cada uno no puedes separar el tipo de las personas que vinieron.
:::
:::si 7
Sumaste. Cada región se cruza con cada clase de participante.
:::
:::pista
Cuenta primero los tipos.
:::
:::solución
$$3\cdot2\cdot2=12$$
:::
### Informe de un grupo
En una sesión de 8, una persona dijo que el curso era largo y 5 asintieron. ¿Cómo lo escribes?
:::opciones
- "En un grupo se dijo que el curso era largo y varias personas estuvieron de acuerdo" :: Correcto. Cuenta qué pasó y quién lo apoyó, sin convertirlo en porcentaje.
- "El 75 % de los participantes considera largo el curso" :: Asentir después de oír a otra persona no es una respuesta independiente.
- "Los beneficiarios consideran largo el curso" :: Son ocho personas de un grupo. Falta ver si aparece en los demás.
:::
:::pista
¿Qué hubieran dicho esas cinco si les preguntabas primero a ellas?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si una persona domina,** el resumen termina siendo su opinión. Quien modera reparte la palabra: "Me gustaría oír a quien no ha hablado".
- **El silencio también es un dato.** Puede ser acuerdo, vergüenza o miedo. Se anota y no se interpreta sin preguntar.
- **No se promete secreto.** Puedes cuidar la grabación, pero no controlar lo que cuenten los demás al salir. Se dice al empezar.
- **El tiempo de la fórmula es un promedio.** Nadie habla por turnos iguales. Sirve para ver si sobran preguntas.

## En R
```r
minutos <- function(T, i, k, q) (T - i) / (k * q)
c(minutos(90, 20, 8, 10), minutos(90, 20, 7, 5))       # 0.875 2.000
tipos <- expand.grid(sexo = c("mujeres", "hombres"), zona = c("urbana", "rural"))
nrow(tipos) * 2                                        # 8 sesiones
```

## Para el informe
:::anota
"Se hicieron ocho grupos focales de 6 a 9 personas, {1:dos por cada combinación de sexo y zona}. {2:El costo del pasaje apareció en los cuatro grupos rurales y en ninguno urbano}."
1 arriba | quiénes estaban juntos
2 abajo | se cuentan grupos, no personas
:::

## Dónde leerlo
- <a href="https://www.swisstph.ch/fileadmin/user_upload/SwissTPH/Topics/Society_and_Health/Focus_Group_Discussion_Manual_van_Eeuwijk_Angehrn_Swiss_TPH_2017_2.pdf" target="_blank" rel="noreferrer">Manual de Van Eeuwijk y Angehrn (2017), Swiss TPH</a>, abierto y en inglés. Trae el tamaño del grupo, la preparación, el papel de quien modera y el análisis.
