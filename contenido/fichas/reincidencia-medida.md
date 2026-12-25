---
en: recidivism, stock versus cohort
simbolos: ["r", "n"]
alias: [reincidencia, reingreso, cohorte de egresados, puerta giratoria, cárcel, vuelven a prisión, usuarios frecuentes]
preguntas: ["¿Cuántos de los que salen de prisión vuelven?", "¿Por qué hay dos cifras de reincidencia?"]
respuesta: "Se sigue a quienes salieron en un año y se cuenta cuántas personas volvieron. Mirar a los que están dentro exagera, porque quienes vuelven mucho aparecen muchas veces."
formula: |
  $$\text{reincidencia}=\frac{\n{1}{r}}{\n{2}{n}}$$
  1 arriba | personas que volvieron en el plazo
  2 abajo | personas que salieron ese año
  lee | la reincidencia es la parte de las personas que salieron en un año y volvieron antes de cierto plazo.
figura: reincidencia-medida
confunde:
  - [estadia-visitantes, "**\"La mitad de los presos ya estuvo antes, así que la mitad de los que salen vuelve.\"** Es falso. Son dos grupos distintos. Dentro se juntan los que entran una y otra vez."]
---
## La idea
Dos frases que parecen iguales:

- "De cada 100 personas presas, tantas ya habían estado."
- "De cada 100 personas que salen, tantas vuelven."

**La primera mira a los que están. La segunda, a los que salen.** Un grupo pequeño que entra cinco veces llena la primera y casi no pesa en la segunda.

En Estados Unidos un equipo revisó años de registros. Contando ingresos, parecía que la mitad volvía. Contando **personas, dos de cada tres no volvieron nunca** en doce años.

**Siempre hace falta el plazo.** En Uruguay se siguió a quienes salieron en 2019: 29 % había vuelto a los seis meses, 44 % al año y 66 % a los tres años. "La reincidencia es 44 %" y "es 66 %" son la misma gente.

Pasa igual con quienes vuelven a emergencias, a un comedor o a un programa de empleo.

## Un ejemplo resuelto
En unos años pasaron por un penal 100 personas. 90 entraron una vez. 10 entraron cinco veces cada una. Cifras inventadas.
:::anota
$$\n{1}{\frac{10}{100}=10\%}\qquad\n{2}{\frac{50}{140}\approx36\%}$$
1 arriba | contando personas
2 abajo | contando ingresos
:::
Son 140 ingresos y 50 son de esas diez personas. **Las dos cifras son correctas.** Para diseñar celdas importa la segunda. Para decir "la gente que sale vuelve", la primera.

## Problemas
### Personas que vuelven
De 400 personas que salieron en 2023, 120 volvieron en dos años. Entre ellas sumaron 180 reingresos. ¿Cuál es la reincidencia a dos años, en porcentaje?
:::respuesta 30
Correcto.
:::
:::si 45
Contaste reingresos. Algunas personas volvieron más de una vez.
:::
:::pista
¿Personas o ingresos?
:::
:::solución
$120/400=0.3$.
:::
### Ingresos de los que vuelven
Por un penal pasaron 80 personas que entraron una vez y 20 que entraron cuatro veces. ¿Qué porcentaje de los ingresos es de esas 20?
:::respuesta 50
Correcto.
:::
:::si 20
Es el porcentaje de personas.
:::
:::pista
Cuenta todos los ingresos.
:::
:::solución
Son $80+20\cdot4=160$ ingresos y 80 son de ellas: la mitad.
:::
### Programa de talleres
Los que hicieron talleres vuelven 20 % y los demás, 40 %. ¿Se puede decir que los talleres bajan la reincidencia a la mitad?
:::opciones
- No: quizá entraron los que igual no iban a volver :: Correcto. A los talleres van quienes tienen buena conducta y ganas.
- Sí, es la mitad :: Es la mitad entre grupos que ya eran distintos.
- Sí, si son más de mil personas :: Con más gente la misma diferencia sigue sin explicarse.
:::
:::pista
¿Quién se inscribe en un taller?
:::
:::solución
La primera. Haría falta un sorteo o un grupo de comparación parecido, como al [[politica-carcel|comparar jueces]].
:::

## Cuándo no vale
- **Volver no es delinquir.** Hay quien reincide y no lo atrapan. Y quien vuelve por faltar a una firma.
- **Entre países.** Unos cuentan una nueva denuncia, otros una condena y otros el regreso a prisión.
- **Quienes murieron o migraron** no pueden volver y quedan en el denominador.

## Para el informe
:::anota
"De las personas que salieron en 2023, {1:30 % volvió a prisión en los dos años siguientes}. {2:No incluye delitos que no llegaron a prisión}."
1 arriba | quiénes, qué y en cuánto tiempo
2 abajo | lo que la cifra no ve
:::

## Dónde leerlo
- Rhodes, <a href="https://blogs.lse.ac.uk/usappblog/2014/10/17/american-prisons-are-not-a-revolving-door-most-released-offenders-never-return/" target="_blank" rel="noreferrer">American prisons are not a revolving door</a>, 2014, en inglés.
- Ministerio del Interior de Uruguay, <a href="https://www.gub.uy/ministerio-interior/sites/ministerio-interior/files/documentos/publicaciones/MI%20Reincidencia%20Penitenciaria%20-%20Informe%20vF3_0.pdf" target="_blank" rel="noreferrer">informe de reincidencia penitenciaria</a>.
