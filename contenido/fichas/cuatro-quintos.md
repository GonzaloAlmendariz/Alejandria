---
en: four-fifths rule, adverse impact
simbolos: ["a", "b"]
alias: [regla de los cuatro quintos, four-fifths rule, 80 % rule, impacto adverso, adverse impact, discriminación en la contratación]
preguntas: ["¿Mi proceso de selección perjudica a las mujeres?", "¿Cómo reviso si una prueba deja fuera a un grupo?"]
respuesta: "Se divide la parte de un grupo que fue elegida entre la del grupo más elegido. Si da menos de 0.8, el proceso se revisa. No prueba discriminación."
formula: |
  $$\text{razón}=\frac{\n{1}{a}}{\n{2}{b}}$$
  1 arriba | parte elegida del grupo que se revisa
  2 abajo | parte elegida del grupo más elegido
  lee | la razón es la tasa del grupo entre la tasa del grupo más elegido.
figura: cuatro-quintos
confunde:
  - [equidad-modelo, "Compara los errores de un modelo en dos grupos. Aquí solo se mira a cuántos se eligió de cada uno."]
  - [postulaciones-ficticias, "Es un experimento que sí prueba si se discrimina. Esta regla solo dice dónde mirar."]
---
## La idea
Una empresa contrata a 12 mujeres y 24 hombres. ¿Hay un problema? **Falta saber cuántos postularon.** Con esa cifra se calcula qué parte de cada grupo fue elegida.

$a$ y $b$ son esas partes. Estados Unidos usa desde 1978 un límite práctico: si un grupo es elegido a menos de cuatro quintos del ritmo del otro, la empresa debe revisar su proceso.

**Es una alarma, no una sentencia.** Pasar de 0.8 no garantiza que todo esté bien, y quedar debajo no prueba mala intención. Obliga a preguntar en qué paso se pierde la gente y si ese paso mide algo del trabajo.

## Un ejemplo resuelto
Datos inventados. Postularon 60 mujeres y se eligió a 12. Postularon 80 hombres y se eligió a 24:
:::anota
$$\frac{\n{1}{0.20}}{\n{2}{0.30}}=0.67$$
1 arriba | 12 de 60
2 abajo | 24 de 80
:::
Está por debajo de 0.8. Al revisar paso por paso, las dos tasas eran iguales hasta la prueba de cargar 30 kilos. El puesto exige cargar 10. **Se cambia la prueba.**

## Problemas
### Razón de un proceso
De 100 personas de provincia se eligió a 30. De 100 de la capital, a 45. ¿Cuánto vale la razón? Usa dos decimales.
:::respuesta 0.67
Correcto.
:::
:::si 0.15
Restaste. La regla usa un cociente.
:::
:::si 1.5
Dividiste al revés. Va abajo el grupo más elegido.
:::
:::pista
0.30 entre 0.45.
:::
:::solución
$0.30/0.45=0.67$, menos de 0.8.
:::
### Tasa mínima
Se eligió a 50 % de los hombres. ¿Qué porcentaje de las mujeres, como mínimo, debe elegirse para no caer debajo de cuatro quintos?
:::respuesta 40
Correcto.
:::
:::si 30
Restaste 20 puntos. Cuatro quintos de 50 es otra cosa.
:::
:::pista
Cuatro quintos de 50.
:::
:::solución
$0.8\cdot50=40$.
:::
### Muy pocos postulantes
Se eligió a 1 de 4 mujeres y a 2 de 4 hombres. La razón es 0.5. ¿Qué se concluye?
:::opciones
- Nada todavía: con una mujer más elegida, serían iguales :: Correcto. Se juntan varios procesos antes de juzgar.
- Que se discrimina a las mujeres :: Con ocho personas, el azar da esa diferencia muchas veces.
- Que todo está bien :: Tampoco se puede afirmar.
:::
:::pista
¿Cuánto cambia la razón si se mueve una persona?
:::
:::solución
La primera. La propia norma pide más datos cuando los números son chicos.
:::

## Cuándo no vale
- **Con miles de postulantes,** una razón de 0.9 puede ser una diferencia real y seria. La regla no la ve.
- **Si casi no postularon mujeres,** la razón sale bien y el problema está antes, en el aviso.
- **En el Perú no es una norma.** Se puede usar como referencia, diciendo de dónde viene.

## Para el informe
:::anota
"Se eligió a 20 % de las mujeres y a 30 % de los hombres. {1:La razón, 0.67, pide revisar el proceso}. {2:La diferencia aparece en la prueba física}."
1 arriba | una alarma, no una acusación
2 abajo | en qué paso
:::

## Dónde leerlo
- Código federal de Estados Unidos, <a href="https://www.ecfr.gov/current/title-29/subtitle-B/chapter-XIV/part-1607/subject-group-ECFRdb347e844acdea6/section-1607.4" target="_blank" rel="noreferrer">sección 1607.4</a>, en inglés. La regla y sus excepciones.
