---
en: social norms, empirical and normative expectations, pluralistic ignorance
simbolos: []
alias: [normas sociales, norma social, expectativas empíricas, expectativas normativas, ignorancia pluralista, creencias sobre los demás, social norms, pluralistic ignorance]
preguntas: ["¿La gente lo hace porque quiere o porque todos lo hacen?", "¿Qué cree la gente que piensan los demás?"]
respuesta: "Son reglas que se siguen porque se cree que los demás las siguen y las esperan. Para medirlas se pregunta qué se hace, qué hacen los otros y qué esperan."
formula: |
  $$E=\n{1}{v}-\n{2}{c}$$
  1 arriba | porcentaje que de verdad aprueba
  2 abajo | porcentaje que la gente cree que aprueba
  lee | el error de percepción es el porcentaje real menos el que la gente imagina.
figura: normas-sociales
confunde:
  - [escalas, "**\"Si la mayoría está a favor, el cambio vendrá solo.\"** Es falso si cada uno cree que es el único. En la otra ficha se mide lo que piensa cada persona. Aquí, lo que cree que piensan las demás."]
---
## La idea
Un programa quiere que los padres varones pidan permiso por paternidad. La encuesta dice que el 78 % lo aprueba. Y casi nadie lo pide. **Falta preguntar qué cree cada uno que piensan los demás.**

Según Cristina Bicchieri, hay una **norma social** cuando una persona sigue una regla con dos condiciones: cree que los demás la siguen y cree que los demás esperan que ella la siga. Por eso se preguntan cuatro cosas:

1. **Qué hace:** "¿usted pidió permiso?"
1. **Qué aprueba:** "¿le parece bien que un padre lo pida?"
1. **Qué cree que hacen:** "de 10 padres de su trabajo, ¿cuántos lo piden?"
1. **Qué cree que aprueban:** "de 10 compañeros, ¿cuántos lo ven bien?"

Y una quinta, con un caso imaginario: "si supiera que casi todos lo aprueban, ¿lo pediría?".

**A veces todos se equivocan igual.** En Arabia Saudita, el 87 % de un grupo de hombres casados aprobaba que las mujeres trabajen fuera de casa, y unas tres cuartas partes creía que eran menos. Decirles la cifra subió de 23 a 32 % los que inscribieron a su esposa en una aplicación de empleo.

**No siempre hay una norma.** Usar paraguas cuando llueve es costumbre: cada uno lo haría aunque nadie más lo hiciera.

## Un ejemplo resuelto
Son datos inventados, del permiso por paternidad:

| | |
|---|--:|
| Lo aprueba | 78 % |
| Cree que lo aprueban, en promedio | 45 % |
| Lo pidió | 12 % |
| Cree que lo piden, en promedio | 10 % |

:::anota
$$\n{1}{78}-\n{2}{45}=33\text{ puntos}$$
1 arriba | lo que se respondió en privado
2 abajo | lo que cada uno imagina de los demás
:::
**La conducta la adivinan bien, y la aprobación no.** Un afiche que diga "78 de cada 100 compañeros lo ven bien" corrige el error. Uno que diga "solo 12 de 100 lo piden" lo empeora: enseña que lo normal es no pedirlo.

## Problemas
### Error de percepción
El 82 % de los vecinos aprueba que se multe a quien bota basura. En promedio, creen que lo aprueba el 47 %. ¿De cuántos puntos es el error?
:::respuesta 35
Correcto.
:::
:::si 64.5
Ese es el promedio de las dos cifras. Se restan.
:::
:::si 57.3
Dividiste una entre otra. Aquí se usa la resta, en puntos.
:::
:::pista
$82-47$.
:::
:::solución
$$82-47=35$$
:::
### Efecto de dar la cifra
A la mitad de un grupo, sorteada, se le dijo cuántos aprueban. Se inscribió el 33 %. En la otra mitad, el 25 %. ¿En cuántos puntos subió la inscripción?
:::respuesta 8
Correcto.
:::
:::si 32
Ese es el aumento relativo: un tercio más. Aquí se piden puntos.
:::
:::si 58
Sumaste.
:::
:::pista
$33-25$.
:::
:::solución
$$33-25=8$$
:::
### El afiche
En un distrito, 6 de cada 10 pasajeros pagan su boleto. Se quiere que paguen más. ¿Qué afiche se evita?
:::opciones
- "Cuatro de cada 10 pasajeros no pagan" :: Correcto, ese se evita. Es verdad, y le dice a quien paga que muchos no lo hacen.
- "La mayoría de los pasajeros paga su boleto" :: Este usa la norma a favor.
- "8 de cada 10 pasajeros creen que está mal no pagar" :: Este muestra qué esperan los demás. Si el dato es cierto, ayuda.
:::
:::pista
¿Qué aprende de los demás quien lo lee?
:::
:::solución
La primera. Es la que se evita: un mensaje sobre lo que hacen los demás empuja hacia lo que hacen los demás, sea bueno o malo.
:::

## Cuándo no vale
- **"Los demás" sin decir quiénes.** La gente piensa en su familia, su barrio o su trabajo. Se nombra al grupo.
- **La aprobación también se finge.** Ese 78 % puede estar inflado. Se responde en privado.
- **Inventar la cifra.** Se comunica solo un dato real. Mentir funciona una vez.
- **Cuando sí es minoría.** Si solo el 30 % aprueba, decirlo hace daño. Se trabaja con otra cosa.

## En R
```r
c(aprobacion = 78 - 45, conducta = 12 - 10)     # 33 2
cree <- c(3, 5, 4, 6, 4, 5)                     # "de 10 compañeros, ¿cuántos?"
10 * mean(cree)                                 # 45
```

## Para el informe
:::anota
"{1:El 78 % aprueba el permiso y cree que lo aprueba el 45 %}. {2:Se preguntó por 'los compañeros de su trabajo'}. {3:Se recomienda comunicar la aprobación real, y no cuántos lo piden}."
1 arriba | las dos cifras juntas
2 abajo | quiénes son "los demás"
3 abajo | cuál ayuda y cuál no
:::

## Dónde leerlo
- <a href="https://www.irh.org/wp-content/uploads/2016/09/Bicchieri_MeasuringSocialNorms.pdf" target="_blank" rel="noreferrer">Bicchieri, cómo medir normas sociales</a>, abierto, en inglés. Las preguntas, con ejemplos de saneamiento y de violencia.
- <a href="https://bfi.uchicago.edu/insight/research-summary/misperceived-social-norms-female-labor-force-participation-in-saudi-arabia" target="_blank" rel="noreferrer">Universidad de Chicago, resumen del estudio en Arabia Saudita</a>, abierto, en inglés. El experimento con 500 hombres y lo que pasó meses después.
