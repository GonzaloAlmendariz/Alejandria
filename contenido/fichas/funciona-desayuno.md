---
en: what works, school meals
simbolos: ["e", "u", "s"]
alias: [qué funciona en alimentación escolar, desayuno escolar, almuerzo escolar, Qali Warma, alimentación escolar, school feeding, school meals]
preguntas: ["¿Los desayunos escolares mejoran el aprendizaje?", "¿Qali Warma redujo la anemia?"]
respuesta: "Dar de comer en la escuela sube un poco la matrícula y matemática. En el Perú, Qali Warma mejoró la memoria de algunos, sin efecto visto en anemia."
formula: |
  $$\text{come de más}=\n{1}{e}\cdot\n{2}{u}-\n{3}{s}$$
  1 arriba | lo que se entrega
  2 abajo | la parte que se come
  3 arriba | lo que deja de comer en casa
  lee | lo que come de más es lo entregado, por la parte que se come, menos lo que deja de comer en casa.
figura: funciona-desayuno
confunde:
  - [fidelidad, "Esa mide si el programa se entregó como se planeó. Aquí se ve que, aun entregado, falta que se coma."]
  - [resultado-sustituto, "**\"Se repartió el 100 % del hierro, así que bajará la anemia.\"** Es falso. Entre la ración y la sangre hay varios pasos. La otra ficha trata de medir algo cercano en lugar de lo que importa."]
---
## La idea
Un programa de alimentación escolar promete muchas cosas a la vez: que coman, que vayan a clase, que aprendan y que no tengan anemia. Los estudios muestran que unas se cumplen y otras no.

**Una revisión de 2025 juntó 40 estudios** con unos 91 000 estudiantes. En países de ingreso bajo y medio:

| Resultado | Efecto | Confianza |
|:--|:--|:--|
| Matemática | Sube un poco | Alta |
| Matrícula | Sube un poco | Alta |
| Talla y peso para la edad | Suben poco, probablemente | Media |
| Lectura | Casi nada | Baja |
| Asistencia | Casi nada | Baja |

**En el Perú,** la evaluación de Qali Warma encontró mejoras en memoria y en pruebas cognitivas sobre todo en niños que no desayunan en casa, menores de 9 años y de distritos pobres. No encontró cambios en asistencia ni en estado nutricional.

Otro estudio miró a 15 334 niños de 3 a 5 años, con encuestas de 2014 a 2017. **No halló efecto en anemia ni en desnutrición crónica.** Los autores dan dos explicaciones: se come solo una parte de lo entregado, y la familia sirve menos en casa.

Esas dos fugas caben en una cuenta. Se entregan $e$ calorías, se come una parte $u$ y en casa se dejan de comer $s$.

## Un ejemplo resuelto
Una ración inventada de 500 calorías. El niño come el 80 % y en su casa le sirven 250 menos, porque ya desayunó:
:::anota
$$\n{1}{500}\cdot\n{2}{0.8}-\n{3}{250}=150$$
1 arriba | la ración
2 abajo | deja un quinto en el plato
3 arriba | lo que ya no come en casa
:::
**150 calorías de más,** menos de un tercio de la ración. En un niño que no desayunaba en casa, $s$ es cero y son 400. Eso ayuda a entender por qué los efectos se ven en esos niños.

**Lo que no se come en casa no se pierde.** Queda para un hermano, o ahorra dinero a la familia. Es una ayuda. No es nutrición para ese niño.

## Problemas
### Calorías de más
Se entregan 600 calorías, se come el 70 % y en casa se deja de comer 200. ¿Cuántas calorías come de más el niño?
:::respuesta 220
Correcto.
:::
:::si 400
Supusiste que se come toda la ración.
:::
:::si 420
Falta restar lo que deja de comer en casa.
:::
:::pista
Primero, cuánto come de la ración.
:::
:::solución
$600\cdot0.7-200=220$.
:::
### Hierro que llega
La ración trae 6 miligramos de hierro. Los niños comen la mitad de la ración. Necesitan 5 miligramos de más al día. ¿Cuántos miligramos faltan?
:::respuesta 2
Correcto.
:::
:::si -1
Contaste lo entregado, 6, y no lo comido.
:::
:::si 3
Eso es lo que reciben. Se piden los que faltan.
:::
:::pista
Reciben la mitad de 6.
:::
:::solución
$5-6\cdot0.5=2$.
:::
### Qué indicador poner
Un ministerio quiere evaluar su desayuno escolar por la caída de la anemia en primaria en un año. ¿Qué propones?
:::opciones
- Medir cuánto se come y atención en clase, y dejar la anemia para un programa con hierro que se controle :: Correcto. Lo primero puede cambiar con un desayuno. Con lo visto en el Perú, la anemia no se movió.
- Aceptar, porque la ración trae hierro :: Traerlo no es comerlo.
- Medir raciones entregadas :: Dice que el camión llegó.
:::
:::pista
¿Qué puede cambiar un desayuno en un año?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Los menús cambian.** Un programa con carne o sangrecita aceptada por los niños puede dar otro resultado en anemia.
- **La evaluación con encuestas no tiene sorteo.** Compara niños parecidos en lo que se midió.
- **Sin escuela no hay desayuno.** Los más pobres pueden ser los que no van.

## Para el informe
:::anota
"Un desayuno escolar {1:ayuda un poco a la matrícula y a matemática}. En el Perú, {2:no se ha visto que baje la anemia}. {3:Recomendamos medir cuánto se come antes de cambiar la ración}."
1 arriba | lo que se puede esperar
2 abajo | lo que se suele prometer
3 abajo | el paso que casi nadie mide
:::

## Dónde leerlo
- Cochrane, 2025, <a href="https://www.cochrane.org/evidence/CD014794_can-school-meal-programs-improve-health-and-educational-goals-children-experiencing-socioeconomic" target="_blank" rel="noreferrer">revisión sobre alimentación escolar</a>, en inglés. Se leyó el resumen.
- Ministerio de Educación, <a href="https://repositorio.minedu.gob.pe/handle/20.500.12799/6585" target="_blank" rel="noreferrer">evaluación de impacto de Qali Warma</a>. Se leyó el resumen.
- <a href="https://dialnet.unirioja.es/descarga/articulo/8070660.pdf" target="_blank" rel="noreferrer">Estudio sobre Qali Warma, anemia y desnutrición crónica</a>.
