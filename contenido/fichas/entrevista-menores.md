---
en: surveying children and adolescents, assent
simbolos: [n, v, h, p, a]
alias: [encuesta a niños, encuesta a adolescentes, menores de edad, asentimiento, permiso de los padres, encuestas en colegios, child assent, parental consent]
preguntas: ["¿Puedo encuestar a un menor de edad?", "¿Basta con el permiso de la mamá?", "¿Qué hago si un niño cuenta algo grave?"]
respuesta: "Es una entrevista que necesita dos síes: el del adulto responsable y el del menor. Uno no reemplaza al otro, y cualquiera de los dos puede parar."
formula: |
  $$n=\n{1}{v}\cdot\n{2}{h}\cdot\n{3}{p}\cdot\n{4}{a}$$
  1 abajo | viviendas visitadas
  2 arriba | parte donde vive un menor de esa edad
  3 abajo | adultos que dan permiso
  4 arriba | menores que aceptan
  lee | las entrevistas son las viviendas, por las que tienen un menor, por el permiso y por su sí.
figura: entrevista-menores
confunde:
  - [etica-evaluacion, "**\"La mamá firmó, así que el niño tiene que contestar.\"** Es falso. Si el niño no quiere, no hay entrevista. La otra ficha trata el consentimiento en general. Aquí hay una persona que depende de otra y a la que le cuesta decir que no."]
---
## La idea
**Primero, si hace falta.** Preguntarle a un niño se justifica cuando nadie más puede contestar: cómo lo tratan en el colegio, qué siente. Si la madre lo sabe igual de bien, se le pregunta a ella.

**Después, los dos permisos:**

- **Consentimiento** del padre, la madre o el tutor.
- **Asentimiento** del menor, con palabras que entienda, y sin su familia presionando.

**La norma peruana.** El reglamento de datos personales (DS 016-2024-JUS) pide el consentimiento de los padres o tutores para tratar datos de **menores de 14 años**. De 14 a 17 pueden consentir ellos mismos, si la información está en un lenguaje que comprendan. En una encuesta conviene pedir los dos permisos igual, y es lo que piden las guías de ética.

La misma norma no deja usar a un menor para averiguar sobre su familia, como cuánto ganan sus padres, sin permiso de ellos.

**Durante la entrevista:**

- Se le recuerda que puede saltar preguntas o parar. Quedarse callado también es una manera de decir que no.
- **Antes de empezar se le dice qué no se podrá guardar en secreto.** Si cuenta que alguien le hace daño, habrá que avisar.
- Hay un plan escrito de a quién se llama.
- A quien entrevista no se le paga por entrevista. Lo empujaría a seguir cuando debe parar.

## Un ejemplo resuelto
Son datos inventados. Se visitan 1000 viviendas. En 35 % vive alguien de 12 a 17 años, el 80 % de los adultos da permiso y el 90 % de los adolescentes acepta.
:::anota
$$1000\cdot\n{1}{0.35}\cdot\n{2}{0.80\cdot0.90}=252$$
1 abajo | la pérdida más grande
2 arriba | los dos permisos juntos, 72 %
:::
**De 1000 viviendas salen 252 entrevistas.** Si solo se pidiera el permiso de los padres serían 280. Las 28 de diferencia son adolescentes que habrían contestado sin querer.

**En un colegio la cuenta es otra.** El permiso se manda en un papel y muchos no vuelven. Un papel que no vuelve no es un no de la familia ni un sí: es un caso sin respuesta, y los que faltan suelen ser distintos.

## Problemas
### Viviendas por visitar
Necesitas 270 entrevistas. En 40 % de las viviendas hay un adolescente, el 75 % de los adultos da permiso y el 90 % de los adolescentes acepta. ¿Cuántas viviendas visitas?
:::respuesta 1000
Correcto.
:::
:::si 900
Falta el sí del adolescente.
:::
:::si 400
Contaste los dos permisos y olvidaste que en muchas viviendas no hay adolescentes.
:::
:::pista
$0.40\cdot0.75\cdot0.90=0.27$.
:::
:::solución
$$\frac{270}{0.27}=1000$$
:::
### Permiso de la madre
La madre firmó. El niño de 11 años mira al suelo y contesta "no sé" a todo. ¿Qué hace la entrevistadora?
:::opciones
- Le pregunta si quiere parar, y si no contesta, termina :: Correcto. Con su actitud está diciendo que no.
- Sigue, porque tiene el permiso firmado :: Ese es el permiso de la madre. Falta el suyo.
- Le pide a la madre que lo convenza :: Le quita la posibilidad de negarse.
:::
:::pista
¿De quién es la entrevista?
:::
:::solución
La primera. Se anota como rechazo y se le agradece igual.
:::

## Cuándo no vale
- **Los más pequeños no pueden con un cuestionario común.** Las escalas de cinco puntos y los períodos como "el último mes" fallan. Se prueba antes con niños de esa edad. Ve [[cognitiva|entrevista cognitiva]].
- **En el salón de clase cuesta negarse.** Se ofrece otra actividad a quien no quiera, sin que se note quién fue.
- **Temas de violencia o abuso** necesitan especialistas, no solo un buen protocolo. Ve [[violencia-encuesta|encuestas sobre violencia]].
- **La norma puede cambiar y tener excepciones.** Antes de un estudio se consulta a un comité de ética y a quien asesore en lo legal.

## En R
```r
entrevistas <- function(v, h, p, a) v * h * p * a
entrevistas(1000, .35, .80, .90)                 # 252
270 / (.40 * .75 * .90)                          # 1000
```

## Para el informe
:::anota
"Se pidió {1:el consentimiento del adulto responsable y el asentimiento de cada adolescente}. No aceptó el 20 % de los adultos ni, {2:con permiso de ellos, el 10 % de los adolescentes}."
1 arriba | los dos permisos
2 abajo | cada pérdida por separado
:::

## Dónde leerlo
- <a href="https://www.unicef.org/innocenti/media/10406/file/UNICEF-Innocenti" target="_blank" rel="noreferrer">UNICEF Innocenti (2025)</a>, abierto y en inglés. Temas delicados con niños: consentimiento, límites del secreto y pago del equipo.
- <a href="https://www.ifrc.org/sites/default/files/2021-11/Guidelines-for-Ethical-Evaluations-and-Research-with-Children.pdf" target="_blank" rel="noreferrer">Cruz Roja Internacional, guía para evaluaciones con niños</a>, abierta y en inglés.
- <a href="https://www.congreso.gob.pe/Docs/DGP/DIDP/files/ds_016-2024-jus.pdf" target="_blank" rel="noreferrer">Decreto Supremo 016-2024-JUS</a>, artículos 22 a 25.
