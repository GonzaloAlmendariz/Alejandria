---
en: what works, teacher performance pay
simbolos: ["b", "p", "q"]
alias: [bono docente, Bono Escuela, pago por mérito, teacher performance pay, incentivos a docentes]
preguntas: ["¿Sirve pagar un bono a los docentes?", "¿Qué pasó con el Bono Escuela?"]
respuesta: "Depende de cómo se da. En la India un bono individual subió las notas. En el Perú, un bono al colegio entero no cambió el aprendizaje."
formula: |
  $$\text{motivo}=\n{1}{b}\cdot(\n{2}{p}-\n{3}{q})$$
  1 abajo | monto del bono
  2 arriba | probabilidad de ganarlo si se esfuerza
  3 abajo | probabilidad de ganarlo sin esforzarse más
  lee | el motivo es el bono por lo que sube la probabilidad de ganarlo al esforzarse.
figura: politica-bono-docente
confunde:
  - [pago-resultados, "Ahí se paga a una organización por lo logrado. Aquí se paga a cada docente, además de su sueldo."]
---
## La idea
Dos países probaron lo mismo y obtuvieron resultados opuestos.

| | India, Andhra Pradesh | Perú, Bono Escuela |
|---|---|---|
| Quién gana | cada docente, o el colegio | todo el colegio |
| Con qué se gana | cuánto mejoran sus alumnos | quedar en el 20 % más alto de su grupo |
| Monto | 3 % del sueldo anual, en promedio | algo más de un sueldo al mes |
| Efecto en matemática | +0.28 desviaciones en dos años | ninguno, ni siquiera de 0.01 |

**El bono peruano no era chico.** ¿Qué cambia entonces? Una forma de verlo es preguntar cuánto gana alguien *por esforzarse más*. $b$ es el bono, $p$ la probabilidad de ganarlo con más esfuerzo y $q$, sin él.

En un colegio de cuarenta docentes, el esfuerzo de uno casi no mueve el promedio. Entonces $p$ y $q$ son casi iguales y **el bono no da un motivo.** Es una explicación posible. Los autores del estudio proponen otras, como que la prueba era nueva y los alumnos no se jugaban nada.

## Un ejemplo resuelto
Cifras inventadas. Un bono de 3000 soles al colegio, y un docente que con mucho esfuerzo sube la probabilidad de ganarlo de 20 a 21 %:
:::anota
$$\n{1}{3000}\cdot(\n{2}{0.21}-0.20)=30$$
1 abajo | soles del bono
2 arriba | un punto más, y son cuarenta docentes
:::
**Todo ese esfuerzo vale 30 soles.** Con un bono de 1000 que dependa solo de sus alumnos, y que pase de 30 a 60 %, vale 300. El bono menor motiva diez veces más.

## Problemas
### Colegio lejos del corte
Un colegio está muy abajo. Aunque todos se esfuercen, su probabilidad pasa de 1 a 2 %. El bono es de 2500 soles. ¿Cuántos soles vale el esfuerzo?
:::respuesta 25
Correcto.
:::
:::si 50
Es lo que se espera ganar con esfuerzo. Falta restar lo que se ganaría igual.
:::
:::pista
Resta las dos probabilidades.
:::
:::solución
$2500\cdot(0.02-0.01)=25$.
:::
### Costo por décima
Un bono cuesta 60 soles por alumno al año y sube 0.15 desviaciones. ¿Cuántos soles cuesta cada décima de desviación?
:::respuesta 40
Correcto.
:::
:::si 9
Multiplicaste. Se busca cuánto cuesta 0.1.
:::
:::pista
¿Cuántas décimas hay en 0.15?
:::
:::solución
$60/1.5=40$.
:::
### Cámaras
En una zona rural de la India se pagó a los docentes según los días que probaban su asistencia con una foto. La ausencia bajó 21 puntos y las notas subieron 0.17. ¿Por qué ahí sí?
:::opciones
- Porque asistir depende solo de cada uno :: Correcto. Quien va, gana. No depende de los demás ni de una prueba.
- Porque el bono era enorme :: Lo que más cambió es que la regla era clara y propia.
- Porque son otra cultura :: Con esa respuesta no se podría aprender nada de ningún país.
:::
:::pista
¿Qué controla el docente?
:::
:::solución
La primera. También era un problema distinto: faltaban mucho. Donde nadie falta, no hay qué subir.
:::

## Cuándo no vale
- **Si lo que se mide no es lo que importa.** Se puede subir la nota de la prueba y enseñar menos de lo demás.
- **Si el grupo es chico y se conoce.** En una escuela de tres docentes, un bono al grupo puede funcionar.
- **Llevar el 0.28 a otro sitio.** Es de escuelas rurales de un estado de la India.

## Para el informe
:::anota
"Un bono al colegio entero {1:no cambió el aprendizaje en las secundarias públicas del Perú}. {2:Si se propone otro, tendría que depender de algo que cada docente controle}."
1 arriba | el dato más cercano
2 abajo | lo que habría que cambiar
:::

## Dónde leerlo
- Bellés-Obrero y Lombardi (2019), <a href="https://newsroom.iza.org/en/archive/research/does-pay-for-performance-in-education-work-at-scale" target="_blank" rel="noreferrer">el Bono Escuela del Perú</a>, en inglés. Se leyó el resumen de los autores.
- Muralidharan y Sundararaman (2011), <a href="https://www.nber.org/papers/w15323" target="_blank" rel="noreferrer">Teacher Performance Pay</a>, en inglés. Se leyó el resumen.
- Duflo, Hanna y Ryan (2012), <a href="https://www.hks.harvard.edu/publications/incentives-work-getting-teachers-come-school" target="_blank" rel="noreferrer">Incentives Work</a>, en inglés. Se leyó el resumen.
