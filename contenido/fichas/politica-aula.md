---
en: what works, class size, Maimonides' rule
simbolos: ["n", "k"]
alias: [tamaño de clase, alumnos por aula, regla de Maimónides, class size, Maimonides rule]
preguntas: ["¿Aprenden más los niños en clases más chicas?", "¿Qué pasa cuando se repite un estudio famoso?"]
respuesta: "Una regla de 40 alumnos por aula permitió medir si las clases chicas ayudan. En 1991 parecía que sí. Con diez años de datos nuevos, el efecto fue cero."
formula: |
  $$\text{alumnos por aula}=\frac{\n{1}{n}}{\n{2}{k}}$$
  1 arriba | alumnos del grado
  2 abajo | aulas que pide la regla
  lee | los alumnos por aula son los del grado, divididos entre las aulas que pide la regla.
figura: politica-aula
confunde:
  - [rd, "**\"Los de un lado y otro del corte siempre se parecen.\"** Es falso si alguien puede empujar la cuenta. Con una alumna más se abre otra aula, y hay quien la busca."]
  - [reanalisis, "Trata de rehacer un estudio con los mismos datos. Aquí se repitió con datos nuevos."]
---
## La idea
Comparar aulas grandes y chicas engaña: las chicas suelen estar en el campo y las grandes en colegios muy pedidos. **Una regla da una comparación mejor.** En Israel, ningún aula puede tener más de 40. Con 40 alumnos hay un aula de 40. Con 41, dos aulas de 20 o 21.

Entre un grado de 40 y otro de 41 casi no hay diferencia, salvo el tamaño del aula.

**En 1991,** cada alumno de más bajaba un poco las notas: 0.28 en lengua y 0.23 en matemática, en la escala de la prueba.

**Entre 2002 y 2011,** los mismos investigadores lo repitieron con muchos más datos. El efecto fue **casi cero** en las dos materias.

**Y hallaron una trampa.** Había demasiados grados con 41 o 42 alumnos y muy pocos con 39. Alguien movía alumnos para conseguir otra aula. Corrigieron eso con las fechas de nacimiento, y el efecto siguió en cero.

En la cuenta, $n$ son los alumnos del grado y $k$ las aulas: una hasta 40, dos hasta 80, tres hasta 120.

## Un ejemplo resuelto
Un grado tiene 84 alumnos. Con 84 hacen falta 3 aulas, porque en dos entran 80.
:::anota
$$\frac{\n{1}{84}}{\n{2}{3}}=\n{3}{28}$$
1 arriba | alumnos
2 abajo | aulas
3 arriba | por aula
:::
Con 80 alumnos serían 2 aulas de 40. **Cuatro alumnos más bajan el aula de 40 a 28.**

Eso también es presupuesto: otra aula es otro docente. Antes de pedir clases más chicas, se compara con lo que ese sueldo compraría en otra cosa.

## Problemas
### Alumnos por aula
Con el máximo de 40, un grado tiene 125 alumnos. ¿Cuántos quedan por aula, en promedio?
:::respuesta 31.25
Correcto. Son 4 aulas.
:::
:::si 41.67
En tres aulas entran 120. Hace falta la cuarta.
:::
:::si 40
Es el máximo, no el promedio.
:::
:::pista
En tres aulas entran 120.
:::
:::solución
$125/4=31.25$.
:::
### Aulas para bajar el máximo
Una región tiene 12 000 alumnos en aulas de 30. Quiere aulas de 20. ¿Cuántas aulas **más** necesita?
:::respuesta 200
Correcto.
:::
:::si 600
Es el total de aulas. Ya tenía 400.
:::
:::si 400
Son las que ya tiene.
:::
:::pista
Aulas con 20 menos aulas con 30.
:::
:::solución
$12\,000/20-12\,000/30=200$.
:::
### Señal de alarma
Un subsidio se da a colegios con 100 alumnos o más. Al contar, hay 60 colegios con 100 o 101 y solo 9 con 98 o 99. ¿Qué piensas?
:::opciones
- Que varios ajustaron su matrícula para entrar :: Correcto. Los de un lado y otro ya no son comparables.
- Que es casualidad :: Con cifras así de distintas es muy raro.
- Que el subsidio atrajo alumnos :: Podría ser, pero no los pondría justo en 100.
:::
:::pista
¿Qué gana un colegio por tener uno más?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El efecto nuevo es de Israel** y de clases de entre 20 y 40. No dice qué pasa al bajar de 20 a 12.
- **Medio punto de duda queda siempre.** Cero en promedio puede esconder que ayude a algunos.
- **Un aula más chica puede servir para otra cosa:** menos ruido, menos cansancio del docente.

## Para el informe
:::anota
"{1:El estudio de 1991 hallaba un efecto pequeño}, y {2:al repetirlo con datos nuevos fue cero}. {3:No recomendamos reducir aulas solo para subir notas}."
1 arriba | lo que se cita siempre
2 abajo | lo que se cita poco
3 abajo | la recomendación
:::

## Dónde leerlo
- Angrist, Lavy, Leder-Luis y Shany, <a href="https://www.nber.org/system/files/working_papers/w23486/w23486.pdf" target="_blank" rel="noreferrer">Maimonides Rule Redux</a>, en inglés.
