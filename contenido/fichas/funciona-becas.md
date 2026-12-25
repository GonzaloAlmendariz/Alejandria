---
en: what works, scholarships
simbolos: ["C", "a", "b"]
alias: [becas, Beca 18, becas de estudio, scholarships, Pronabec]
preguntas: ["¿Qué logró Beca 18?", "¿Cuántos becarios habrían estudiado igual sin la beca?"]
respuesta: "Beca 18 subió la matrícula en 24 puntos en universidades y 29 en institutos. Muchos habrían estudiado igual, y los ingresos tardan años en notarse."
formula: |
  $$\text{costo por estudiante de más}=\frac{\n{1}{C}}{\n{2}{a}-\n{3}{b}}$$
  1 arriba | costo de cada beca
  2 abajo | estudian con beca
  3 abajo | habrían estudiado igual
  lee | el costo por estudiante de más es lo que cuesta una beca, dividido entre la parte que estudia con ella menos la que habría estudiado igual.
figura: funciona-becas
confunde:
  - [contrafactual, "**\"El 98 % de los becarios se matriculó: la beca logró 98 %.\"** Es falso. Sin beca se matriculaba cerca de dos de cada tres. La otra ficha explica esa comparación."]
  - [duracion-efecto, "Allá un efecto se apaga con los años. Con las becas puede pasar lo contrario: tarda en aparecer."]
---
## La idea
A un joven de pocos recursos le pagan la carrera y la manutención. ¿Qué cambia? **Depende de qué habría hecho sin la beca,** y de cuántos años se espere para mirar.

**Beca 18 en el Perú.** El MEF comparó a postulantes de 2013 que quedaron apenas a un lado y otro del corte de pobreza. A los pocos años, la beca había logrado:

| Resultado | Universidad | Instituto |
|:--|--:|--:|
| Matricularse | +24 puntos | +29 puntos |
| Empezar a tiempo | +43 | +35 |
| Seguir estudiando | Sin efecto firme | +18 |
| Terminar a tiempo | | +27 |

No subieron las notas. **Donde más cambió fue en los institutos,** de los que se habla menos.

**Becas de secundaria en Ghana.** Se sortearon entre 2064 jóvenes, y se los siguió quince años:

- Terminó la secundaria el 73 % de los becados y el 45 % de los demás.
- **Durante diez años no se vio diferencia en lo que ganaban.** Entre 2020 y 2023, las mujeres becadas ganaban entre 20 y 30 % más.
- De sus hijos murieron menos antes de los tres años: 2.2 % frente a 4 %.

Una evaluación de ingresos a los cinco años habría dicho que no sirvió.

En la cuenta, $C$ es el costo de una beca, $a$ la parte que estudia con ella y $b$ la que habría estudiado igual.

## Un ejemplo resuelto
Una beca cuesta 10 000 soles al año. Con ella se matricula el 95 % y, en un grupo parecido, el 70 %. Son cifras inventadas.
:::anota
$$\frac{\n{1}{10\,000}}{\n{2}{0.95-0.70}}=\n{3}{40\,000}$$
1 arriba | por becario
2 abajo | 25 de cada 100 estudian por la beca
3 arriba | soles por estudiante de más
:::
**Se puede mejorar sin gastar más:** ofrecerla a quienes tienen menos posibilidades de estudiar por su cuenta. Si $b$ baja a 45 %, el costo baja a 20 000.

La cuenta deja fuera algo real. A quien habría estudiado igual también le cambia la vida no tener que trabajar o endeudarse.

## Problemas
### Costo por estudiante de más
Una beca cuesta 9000 soles. Con ella estudia el 95 % y sin ella, el 65 %. ¿Cuántos soles cuesta cada estudiante de más?
:::respuesta 30000
Correcto.
:::
:::si 9473.68
Dividiste entre todos los que estudian. Muchos lo habrían hecho igual.
:::
:::si 13846.15
Dividiste entre los que habrían estudiado igual.
:::
:::pista
Divide entre $0.95-0.65$.
:::
:::solución
$9000/0.30=30\,000$.
:::
### Graduados de más
Se dan 300 becas. Se gradúa el 70 % y en un grupo parecido, el 50 %. ¿Cuántos graduados hay de más?
:::respuesta 60
Correcto.
:::
:::si 210
Son todos los graduados con beca.
:::
:::si 150
Son los que se habrían graduado igual.
:::
:::pista
20 de cada 100.
:::
:::solución
$300\cdot(0.70-0.50)=60$.
:::
### Cuándo medir
Un fondo pide evaluar, a los dos años, si sus becas de secundaria subieron los ingresos. ¿Qué propones?
:::opciones
- Medir a los dos años permanencia y aprendizaje, y dejar listo cómo ubicarlos dentro de diez :: Correcto. A los dos años casi todos siguen estudiando, y sus ingresos no dicen nada.
- Medir ingresos con una muestra más grande :: No es un problema de muestra. Todavía no trabajan.
- Preguntarles cuánto creen que ganarán :: Las expectativas interesan, y no son el resultado.
:::
:::pista
¿Cuándo aparecieron los ingresos en Ghana?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Beca 18 se midió cerca del corte de pobreza.** En los más pobres la beca puede cambiar más.
- **Se perdió el 25.5 % de la muestra** en el seguimiento, que es bastante.
- **No toda beca es igual.** Una paga solo la matrícula y otra incluye vivienda y tutoría.

## Para el informe
:::anota
"Con la beca se matricula el 95 % y {1:sin ella lo haría el 70 %}. {2:Cada estudiante de más cuesta 40 000 soles}. {3:Los ingresos no se podrán juzgar antes de unos diez años}."
1 arriba | la comparación
2 abajo | el costo que importa
3 abajo | para no pedir lo que no se puede ver
:::

## Dónde leerlo
- MEF, <a href="https://www.mef.gob.pe/contenidos/archivos-descarga/Policy_brief_Beca18_Cohorte_2013_(efectos_de_mediano_plazo).pdf" target="_blank" rel="noreferrer">efectos de mediano plazo de Beca 18, convocatoria 2013</a>.
- Duflo, Dupas y Kremer, <a href="https://www.povertyactionlab.org/print/pdf/node/1537?lang=es" target="_blank" rel="noreferrer">becas de secundaria en Ghana</a>, resumen de J-PAL.
