---
en: street count, plant-capture
simbolos: []
alias: [conteo de personas en la calle, personas en situación de calle, personas sin hogar, conteo nocturno, plant capture, colaboradores infiltrados, homeless count, censo de calle]
preguntas: ["¿Cómo cuento a quien duerme en la calle?", "¿A cuántos no vio el equipo?"]
respuesta: "Se cuenta en una sola noche, por zonas. Unos colaboradores esperan en la calle, y la parte de ellos que fue contada dice a cuántos no se vio."
formula: |
  $$\hat H=\n{1}{h}\cdot\frac{\n{2}{R}}{\n{3}{r}}$$
  1 abajo | personas contadas
  2 arriba | colaboradores que había
  3 abajo | colaboradores que fueron contados
  lee | las personas contadas, por los colaboradores que había, dividido entre los que el equipo contó.
figura: conteo-calle
confunde:
  - [captura, "**\"Se contó a 210, así que hay 210.\"** Es falso. Siempre hay gente que el equipo no ve. En la otra ficha hacen falta dos conteos y reconocer a los repetidos. Aquí alcanza una noche, porque se sabe cuántos colaboradores hay."]
---
## La idea
Quien duerme en la calle no sale en una encuesta de hogares. No tiene una dirección y se mueve. Se lo cuenta en una noche, muy tarde, cuando casi todos los demás están en casa.

**Una noche y por zonas.** La ciudad se divide y cada equipo recorre la suya a la misma hora. Así nadie se cuenta dos veces.

**Falta saber a cuántos no se vio.** Alguien duerme en un cajero, en un auto o detrás de un muro. Para medirlo se usan **colaboradores**: personas del estudio que esa noche se quedan en la calle, sin que los equipos sepan quiénes son. A la mañana cuentan si alguien los anotó.

**Si se contó a 28 de 40 colaboradores, se vio al 70 %.** Entonces también se vio cerca del 70 % de los demás.

**Se probó en 1990** en cinco ciudades de Estados Unidos. Los equipos entrevistaron al 67 % de los colaboradores en Nueva Orleans, al 37 % en Nueva York y al 7 % en Chicago. En Chicago, la mitad no vio pasar a ningún equipo.

## Un ejemplo resuelto
Son datos inventados. Se cuenta a 210 personas. Había 40 colaboradores y se contó a 28:
:::anota
$$\hat H=210\cdot\frac{\n{1}{40}}{\n{2}{28}}=300$$
1 arriba | colaboradores
2 abajo | contados
:::
**Faltan unas 90.** Con pocos colaboradores conviene sumar uno arriba y uno abajo. Aquí da casi lo mismo:
$$210\cdot\frac{41}{29}=297$$

**Una noche no es el año.** Mucha más gente pasa por la calle en doce meses que en una noche. Un conteo dice cuántos hay hoy, y sirve para saber cuántas camas faltan.

## Problemas
### Personas que no se vieron
El equipo cuenta a 160 personas. Había 30 colaboradores y se contó a 24. ¿Cuántas personas había?
:::respuesta 200
Correcto.
:::
:::si 128
Multiplicaste por la parte vista. Si faltó gente, el total es mayor que lo contado.
:::
:::si 166
Sumaste los 6 colaboradores que no se vieron. Esos indican qué parte falta, y no cuántas personas.
:::
:::pista
Se vio a 24 de 30, el 80 %.
:::
:::solución
$$160\cdot\frac{30}{24}=200$$
:::
### Lugar de los colaboradores
¿Dónde se ubica a los colaboradores?
:::opciones
- En los lugares donde duerme la gente, en la misma proporción :: Correcto. La parte que se ve de ellos vale para los demás si están en sitios igual de escondidos.
- En plazas bien iluminadas, por seguridad :: Se los vería a todos, y parecería que no faltó nadie.
- Todos en la zona donde más gente duerme :: No se sabría qué pasó en las otras.
:::
:::pista
¿A quién tienen que parecerse?
:::
:::solución
La primera. Van de a dos y con un teléfono. Si un sitio no es seguro, no se usa, y se dice.
:::
### Conteos de dos años
En 2025 se contó en junio, con 12 zonas. En 2026, en febrero, con 18. El número subió 40 %. ¿Qué se puede decir?
:::opciones
- No se sabe, porque cambiaron la época y las zonas :: Correcto. En verano duerme más gente a la vista, y seis zonas nuevas traen su propia gente.
- Que el problema creció 40 % :: Parte de la subida puede venir de buscar en más sitios.
- Que bajó, porque en verano hay menos gente :: Los datos no dicen eso.
:::
:::pista
¿Qué parte se puede comparar?
:::
:::solución
La primera. Se comparan solo las 12 zonas que están en los dos años, y se avisa del cambio de época.
:::

## Cuándo no vale
- **Los equipos sospechan.** Si saben que hay colaboradores, buscan con más cuidado. No se les dice.
- **El equipo decide por el aspecto.** En 1990, algunos solo se acercaban a quien "parecía" vivir en la calle. Se pregunta a todos los que están en la zona.
- **Se quiere saber cómo viven.** A las tres de la mañana no se hace una entrevista larga. Se invita a otra, de día y en un lugar tranquilo.
- **Hay quien duerme en casa de otros.** No tiene vivienda y no está en la calle. Se decide antes a quién incluye la cifra.

**El cuidado de la gente va primero.** No se despierta a nadie, no se toman fotos y no se publica dónde duerme cada grupo.

## En R
```r
total <- function(h, R, r) c(simple = h * R / r, corregida = h * (R + 1) / (r + 1))
round(total(210, 40, 28))      # 300 297
total(160, 30, 24)[["simple"]]     # 200
```

## Para el informe
:::anota
"En la noche del 14 de mayo se contó a {1:210 personas}. Como el equipo registró a {2:28 de 40 colaboradores}, se estima un total cercano a {3:300}."
1 arriba | lo que se vio
2 abajo | cuánto se vio
3 abajo | la cifra para planificar
:::

## Dónde leerlo
- <a href="https://www.scb.se/contentassets/ca21efb41fee47d293bbee5bf7be7fb3/issues-in-the-use-of-a-plant-capture-method-for-estimating-the-size-of-the-street-dwelling-population.pdf" target="_blank" rel="noreferrer">El método probado en cinco ciudades</a>, abierto y en inglés. Las cifras de 1990 y los problemas que aparecieron.
- <a href="https://arxiv.org/html/2403.04058v1" target="_blank" rel="noreferrer">Un análisis de 2024 con esos datos</a>, abierto y en inglés. Qué hacer cuando un colaborador contesta "quizá".
