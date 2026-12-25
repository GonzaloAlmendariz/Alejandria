---
en: what works, childcare
simbolos: ["N", "y", "e"]
alias: [guarderías, cuidado infantil, cuidado diurno, centros infantiles, childcare, daycare]
preguntas: ["¿Una guardería hace que más madres trabajen?", "¿Quién más se beneficia cuando hay dónde dejar al niño?"]
respuesta: "Casi todos los estudios hallan que las guarderías ayudan a trabajar. Lo que se gana depende de cuántas personas de la casa no podían hacerlo antes."
formula: |
  $$\text{empleos de más}=\n{1}{N}\cdot\n{2}{(1-y)}\cdot\n{3}{e}$$
  1 arriba | madres con cupo
  2 abajo | las que no trabajaban
  3 arriba | parte de ellas que empieza
  lee | los empleos de más son las madres con cupo, por la parte que no trabajaba, por la parte de ellas que empieza a hacerlo.
figura: funciona-guarderias
confunde:
  - [funciona-infancia, "**\"La guardería sirve solo para que el niño aprenda.\"** Es falso. También cambia lo que puede hacer el resto de la casa. La otra ficha trata de visitas a la casa y de lo que gana el niño."]
  - [funciona-empleo, "Esa trata de capacitar o de conectar con empresas. Aquí lo que faltaba era tiempo."]
---
## La idea
Un distrito abre 200 cupos de guardería y espera 200 madres trabajando. **No saldrá así, por una razón simple:** muchas ya trabajaban y dejaban al niño con la abuela.

Una revisión del Banco Mundial juntó **22 estudios** de países de ingresos medios y bajos. En 21, las madres trabajaron más, o más horas. Lo que hace la diferencia es el horario, la edad de los niños que recibe y si coincide con la escuela de los hermanos.

**El caso de Río de Janeiro muestra a quién mirar.** La ciudad sorteó los cupos entre 25 500 postulantes. Los investigadores siguieron a unos 4350 niños durante ocho años:

- Casi todos los padres ya trabajaban. **Los que ganaron tiempo fueron los abuelos y los hermanos mayores de 15.**
- El ingreso del hogar subió entre 5 y 10 % los primeros años. Después la diferencia se borró, porque los demás niños también crecieron y fueron a la escuela.
- Los niños con cupo quedaron algo más altos, y eso duró.
- Lo que aprendieron de más se notó un tiempo y luego se igualó.

En la cuenta, $N$ son las madres con cupo, $y$ la parte que ya trabajaba y $e$ la parte de las demás que empieza a trabajar.

## Un ejemplo resuelto
Un programa da 500 cupos. El 60 % de las madres ya trabaja. De las demás, una de cada cinco empieza gracias al cupo. Son cifras inventadas.
:::anota
$$\n{1}{500}\cdot\n{2}{0.40}\cdot\n{3}{0.20}=40$$
1 arriba | cupos
2 abajo | 200 no trabajaban
3 arriba | empieza una de cada cinco
:::
Son 40 empleos de más, no 500. Si cada cupo cuesta 3600 soles al año, son 45 000 por empleo. **Visto solo como programa de empleo, es carísimo.** Pero también cuida a 500 niños, da horas a 300 madres que ya trabajaban y libera a abuelas y hermanas. Todo eso se cuenta en la misma evaluación.

## Problemas
### Empleos de más
Se abren 800 cupos. El 75 % de las madres ya trabaja. De las demás, empieza el 30 %. ¿Cuántos empleos agrega?
:::respuesta 60
Correcto.
:::
:::si 240
Aplicaste el 30 % a todas. Solo puede empezar quien no trabajaba.
:::
:::si 180
Usaste a las que ya trabajaban.
:::
:::pista
¿Cuántas no trabajan?
:::
:::solución
$800\cdot0.25\cdot0.30=60$.
:::
### Costo por empleo
Un centro con 200 cupos cuesta 3000 soles por cupo al año, y 20 madres más trabajan gracias a él. ¿Cuántos soles cuesta cada empleo agregado?
:::respuesta 30000
Correcto. No es toda la historia: también cuida a 200 niños.
:::
:::si 3000
Es el costo de un cupo.
:::
:::si 10
Son los cupos por cada empleo.
:::
:::pista
Costo total entre 20.
:::
:::solución
$200\cdot3000/20=30\,000$.
:::
### A quién entrevistar
Vas a evaluar una guardería y el cuestionario solo pregunta por el trabajo de la madre. ¿Qué cambias?
:::opciones
- Preguntas por el trabajo y las horas de cuidado de todos los mayores de la casa :: Correcto. En Río, el cambio estuvo en abuelos y hermanos.
- Preguntas a la madre si está satisfecha :: Sirve para mejorar el servicio. No dice quién ganó tiempo.
- Nada, la madre es la que importa :: Te perderías a quien cuidaba al niño antes.
:::
:::pista
¿Quién cuidaba al niño antes del cupo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Con un horario hasta el mediodía,** pocas pueden tomar un empleo completo.
- **Si quien no trabaja es por falta de empleo cerca,** el cupo no lo crea.
- **Los niños ganan solo si el cuidado es bueno.** Un mal centro puede ser peor que la abuela.

## Para el informe
:::anota
"Con 500 cupos {1:esperamos unas 40 madres más con empleo}, porque {2:tres de cada cinco ya trabajan}. {3:También mediremos las horas de abuelas y hermanos mayores, y la talla de los niños}."
1 arriba | lo que se agrega
2 abajo | por qué no son 500
3 abajo | lo que suele olvidarse
:::

## Dónde leerlo
- Halim, Perova y Reynolds, <a href="https://openknowledge.worldbank.org/entities/publication/c12c036f-756f-43dc-a267-30ad4075ec46" target="_blank" rel="noreferrer">revisión del Banco Mundial sobre cuidado infantil y trabajo de las madres</a>, en inglés. Se leyó el resumen.
- <a href="https://www.nber.org/system/files/working_papers/w30653/w30653.pdf" target="_blank" rel="noreferrer">Public Childcare, Labor Market Outcomes of Caregivers, and Child Development</a>, en inglés. Es el sorteo de Río de Janeiro.
