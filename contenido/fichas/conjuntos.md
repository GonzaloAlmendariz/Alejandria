---
en: sets, union and intersection
simbolos: ["∩", "∪"]
alias: [conjuntos, unión, intersección, complemento, diagrama de Venn, union, intersection, Venn diagram]
preguntas: ["45 % ve televisión y 60 % oye radio. ¿Cuántos hacen alguna de las dos?", "¿Qué quieren decir ∩ y ∪?"]
respuesta: "La intersección reúne a quienes cumplen las dos condiciones y la unión, a quienes cumplen al menos una. Al sumar dos grupos hay que restar a quienes están en ambos."
formula: |
  $$\n{1}{45}+\n{2}{60}-\n{3}{25}=\n{4}{80}$$
  1 abajo | ven televisión
  2 arriba | oyen radio
  3 abajo | hacen las dos cosas
  4 arriba | hacen al menos una
  lee | cuarenta y cinco más sesenta menos veinticinco es ochenta.
figura: conjuntos
confunde:
  - [independencia, "La intersección es un porcentaje que se mide. Solo si las dos cosas son independientes se obtiene multiplicando."]
  - [varias-menciones, "Es donde más se ve: los porcentajes suman más de 100 porque hay personas en varios grupos."]
---
## La idea
Un conjunto es una lista de personas que cumplen algo. Los signos dicen cómo se combinan:

| Signo | Se lee | Quiénes son |
|:--|:--|:--|
| $A\cap B$ | A y B, la intersección | los que cumplen las dos |
| $A\cup B$ | A o B, la unión | los que cumplen al menos una |
| $A^c$ | no A, el complemento | los que no cumplen A |
| $i\in A$ | $i$ está en A | una persona del grupo |

**La "o" de la matemática incluye a los dos.** "Tiene celular o computadora" cuenta también a quien tiene ambos. En la calle, "té o café" suele querer decir uno solo.

:::anota
$$P(A\cup B)=\n{1}{P(A)+P(B)}-\n{2}{P(A\cap B)}$$
1 abajo | quien está en los dos se contó dos veces
2 abajo | se le quita una
:::

## Un ejemplo resuelto
De cada 100 personas, 45 ven noticias en televisión, 60 las oyen en radio y 25 hacen las dos cosas. Se empieza por el cruce:

| Grupo | Cuenta | Personas |
|:--|:--|--:|
| Las dos | dato | 25 |
| Solo televisión | $45-25$ | 20 |
| Solo radio | $60-25$ | 35 |
| Ninguna | $100-80$ | 20 |

:::anota
$$20+25+35=\n{1}{80}$$
1 abajo | al menos una
:::

**Los que no hacen A o no hacen B** se prestan a error. "Ni televisión ni radio" son 20. "No las dos a la vez" son 75. En un filtro de datos, esa diferencia es un signo.

**Sin el cruce no se puede saber.** Con 45 y 60, la unión puede ir de 60 (todos los de televisión también oyen radio) a 100. El cruce puede ir de 5 a 45.

## Problemas
### Celular o computadora
En un colegio, 70 % de los alumnos tiene celular, 40 % tiene computadora y 30 % tiene los dos. ¿Qué porcentaje tiene al menos uno?
:::respuesta 80 0 %
Correcto.
:::
:::si 110
Contaste dos veces a los que tienen ambos.
:::
:::si 50
Esos son los que tienen uno solo.
:::
:::pista
Se suma y se resta el cruce.
:::
:::solución
$70+40-30=80$. No tiene ninguno el 20 %.
:::
### El menor cruce posible
El 70 % de los hogares tiene agua y el 60 %, desagüe. Sin más datos, ¿cuál es el menor porcentaje que puede tener las dos cosas?
:::respuesta 30 0 %
Correcto.
:::
:::si 42
Eso sale si el agua y el desagüe fueran independientes, que no se sabe.
:::
:::si 0
No caben: $70+60$ pasa de 100, así que algunos deben tener ambos.
:::
:::pista
¿Cuánto se pasa de 100 la suma?
:::
:::solución
$70+60-100=30$. El mayor sería 60, si todos los que tienen desagüe tienen agua.
:::
### Filtro de una base
Se quiere analizar a quienes tienen menos de 30 años **o** trabajan. ¿Quién queda fuera?
:::opciones
- Quien tiene 30 o más y no trabaja :: Correcto. Para quedar fuera hay que fallar las dos.
- Quien tiene 30 o más, o no trabaja :: Eso sacaría a un joven que no trabaja, que sí cumple.
- Quien trabaja y tiene menos de 30 :: Cumple las dos, así que está adentro.
:::
:::pista
Para no cumplir "A o B", ¿qué tiene que pasar?
:::
:::solución
Lo contrario de "A o B" es "ni A ni B". Lo contrario de "A y B" es "le falta al menos una".
:::

## Cuándo no vale
- **Las preguntas de respuesta múltiple** suman más de 100 por esto. No es un error: [[varias-menciones]].
- **Con tres grupos** se restan los tres cruces de a dos y se vuelve a sumar el de los tres.
- **Los dos porcentajes deben tener la misma base.** 45 % de las mujeres y 60 % de los hombres no se suman ni se cruzan.

## En R
```r
tv <- rep(c(TRUE, FALSE), c(45, 55)); radio <- c(rep(TRUE, 25), rep(FALSE, 20), rep(TRUE, 35), rep(FALSE, 20))
c(las_dos = sum(tv & radio), alguna = sum(tv | radio), ninguna = sum(!(tv | radio)))    # 25 80 20
sum(!tv | !radio)      # 75
```

## Para el informe
"El 80 % se informa por televisión o por radio, y el 25 % usa las dos."

## Dónde leerlo
Un <a href="https://math.libretexts.org/Courses/Florida_SouthWestern_State_College/Mathematical_Thinking_MGF_1130_(FSW)/01%3A_PROBLEM_SOLVING/1.02%3A_Solving_Survey_Problems_with_Venn_Diagrams" target="_blank" rel="noreferrer">capítulo sobre encuestas y diagramas de Venn</a> resuelve casos con dos y tres grupos, empezando por el cruce. En inglés.
