---
en: disability-adjusted life year, DALY
simbolos: ["m", "L", "n", "w"]
alias: [AVAD, AVISA, DALY, años de vida ajustados por discapacidad, años de vida perdidos, carga de enfermedad, QALY, AVAC, burden of disease]
preguntas: ["¿Cómo comparo una enfermedad que mata con una que incapacita?", "¿Qué es un AVAD?"]
respuesta: "Suma los años perdidos por morir antes y los años vividos con mala salud, según su gravedad. Un AVAD es un año de vida sana que se perdió."
formula: |
  $$\text{AVAD}=\n{1}{m}\cdot\n{2}{L}+\n{3}{n}\cdot\n{4}{w}$$
  1 arriba | muertes
  2 abajo | años que le quedaban a cada una
  3 arriba | personas enfermas ese año
  4 abajo | gravedad, de 0 a 1
  lee | los años de vida ajustados son las muertes por los años que quedaban, más las personas enfermas por la gravedad.
figura: avad
confunde:
  - [valor-vida, "**\"Una gravedad de 0.2 quiere decir que esa vida vale 80 %.\"** Es falso. Mide cuánta salud se pierde, para decidir dónde ayudar. No mide a la persona."]
  - [tabla-vida, "De ahí sale cuántos años quedaban a cada edad."]
---
## La idea
El dolor de espalda casi no mata y afecta a millones. Una enfermedad rara mata a pocos. Contar solo muertes esconde lo primero. **El AVAD pone las dos cosas en la misma unidad: años de vida sana perdidos.**

Tiene dos partes:

- **Años perdidos por morir:** $m$ muertes por los $L$ años que a cada persona le quedaban, según una tabla igual para todos los países.
- **Años vividos con mala salud:** $n$ personas enfermas durante el año por la gravedad $w$, que va de 0, salud completa, a 1, equivalente a la muerte.

**Aquí menos es mejor.** Un programa se mide por los AVAD que evita. En otros estudios se usa el AVAC, o QALY: cuenta años de vida con calidad ganados, y ahí más es mejor.

## Un ejemplo resuelto
Datos inventados. En una región, una enfermedad causa 10 muertes al año, de personas a las que les quedaban 40 años. Otras 2000 viven con ella, con gravedad 0.1.
:::anota
$$\n{1}{10\cdot40}+\n{2}{2000\cdot0.1}=\n{3}{600}$$
1 arriba | años perdidos por morir antes
2 abajo | años vividos con mala salud
3 arriba | años de vida sana perdidos
:::
Un tercio de la carga no aparece en las estadísticas de muertes.

Un programa que baja todo eso 25 % evita 150 AVAD. Si cuesta 300 000 soles, son 2000 soles por AVAD evitado. Esa cifra se puede comparar con la de un programa contra otra enfermedad.

## Problemas
### Carga de una enfermedad
Una enfermedad causa 5 muertes, con 30 años perdidos cada una, y 800 enfermos con gravedad 0.05. ¿Cuántos AVAD son?
:::respuesta 190
Correcto.
:::
:::si 150
Faltan los años vividos con mala salud.
:::
:::si 40
Faltan los años perdidos por las muertes.
:::
:::pista
Son dos productos que se suman.
:::
:::solución
$5\cdot30+800\cdot0.05=190$.
:::
### Costo por AVAD evitado
Un programa evita 2 muertes, con 35 años cada una, y 100 casos de un año con gravedad 0.2. Cuesta 180 000 soles. ¿Cuántos soles cuesta cada AVAD evitado?
:::respuesta 2000
Correcto.
:::
:::si 2571
Contaste solo las muertes.
:::
:::si 9000
Contaste solo los casos.
:::
:::pista
Primero, cuántos AVAD evita.
:::
:::solución
$2\cdot35+100\cdot0.2=90$, y $180\,000/90=2000$.
:::
### Dos estudios de ceguera
Un estudio usa 0.60 de gravedad para la ceguera y otro, 0.20. El primero encuentra tres veces más carga entre los vivos. ¿Qué concluyes?
:::opciones
- Que la diferencia puede venir solo del peso elegido :: Correcto. Antes de comparar se revisa que usen la misma tabla de pesos.
- Que en el primer lugar hay tres veces más ciegos :: Con el mismo número de personas ya saldría esa diferencia.
- Que uno de los dos se equivocó :: Los dos pesos se usaron en estudios serios, de años distintos.
:::
:::pista
$0.60/0.20$.
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si los pesos vienen de tablas distintas.** Para la ceguera se usó 0.60 en 2004, cerca de 0.20 en 2010 y 0.34 en otra versión de la OMS.
- **Si un estudio descuenta los años futuros y otro no.** La OMS dejó de hacerlo, y los estudios antiguos dan menos.
- **Si la enfermedad daña a la familia,** el cuidado y el dinero perdido no están en la cuenta.

## Para el informe
:::anota
"El programa evita 150 AVAD al año, a 2000 soles cada uno. {1:Un AVAD es un año de vida sana perdido}. {2:Se usaron los pesos de la OMS, sin descuento}."
1 arriba | definido la primera vez
2 abajo | para poder comparar
:::

## Dónde leerlo
- OMS, <a href="https://cdn.who.int/media/docs/default-source/gho-documents/global-health-estimates/ghe2021_daly_methods.pdf" target="_blank" rel="noreferrer">métodos para calcular los AVAD</a>, en inglés. Se leyó salvo los anexos con la lista de pesos.
- DCP3, <a href="https://dcp-3.org/sites/default/files/chapters/Annex%204B.%20Methods%20and%20Summary%20Results_0.pdf" target="_blank" rel="noreferrer">anexo de métodos</a>, en inglés. Los pesos de la ceguera según cada versión.
