---
en: what works, mental health interventions and work
simbolos: ["d", "s"]
alias: [salud mental y trabajo, programas de salud mental, terapia y empleo, mental health interventions, psychotherapy and labour]
preguntas: ["¿Un programa de salud mental ayuda a trabajar más?", "¿Qué significa un efecto de 0.16 desviaciones?"]
respuesta: "Tratar la depresión y la ansiedad mejora los síntomas y también el trabajo: unas 0.16 desviaciones estándar, que se pueden traducir a días."
formula: |
  $$\text{días de más}=\n{1}{d}\cdot\n{2}{s}$$
  1 arriba | efecto en desviaciones estándar
  2 abajo | cuánto varían los días entre personas
  lee | los días de trabajo de más son el efecto en desviaciones estándar, por lo que varían los días de una persona a otra.
figura: funciona-salud-mental
confunde:
  - [emd, "Esa enseña a calcular el efecto en desviaciones estándar. Aquí se hace el camino de vuelta, a días."]
  - [funciona-empleo, "**\"La salud mental es un tema de salud, no de empleo.\"** Es falso. En estos estudios el efecto en el trabajo es parecido al de muchos programas de empleo. La otra ficha da esos números."]
---
## La idea
Un proyecto capacita, da capital y acompaña. Algunas participantes tienen depresión y dejan de ir. **¿Conviene incluir atención psicológica en un proyecto económico?**

Una revisión juntó **39 programas de salud mental** en países de ingresos medios y bajos, todos con sorteo:

| Grupo | Síntomas | Trabajo |
|:--|--:|--:|
| Depresión, ansiedad y similares | Mejoran 0.25 | Mejora 0.16, entre 0.05 y 0.27 |
| Trastornos graves | Mejoran 0.39 | Mejora 0.30, entre 0.06 y 0.54 |

Son desviaciones estándar. **Trabajo** incluye tener empleo, trabajar más días y poder cumplir las tareas.

**Dos cosas útiles para quien diseña:**

1. En muchos programas la atención la dio **gente de la comunidad con entrenamiento y supervisión**, no solo psicólogos.
1. El efecto en el trabajo es menor que en los síntomas, y sigue siendo valioso. Sentirse mejor es el camino, y además vale por sí mismo.

En la cuenta, $d$ es el efecto en desviaciones estándar y $s$ la desviación estándar de los días trabajados.

## Un ejemplo resuelto
En una zona se trabaja en promedio 14 días al mes. Los días varían entre personas con una desviación estándar de 10. Cifras inventadas:
:::anota
$$\n{1}{0.16}\cdot\n{2}{10}=1.6$$
1 arriba | lo que halló la revisión
2 abajo | en días al mes
:::
Un día y medio más al mes. Si el jornal es de 50 soles, son 80 soles. La atención de ocho sesiones cuesta 320 por persona. **Se recupera en cuatro meses,** si el efecto dura ese tiempo.

Se recupera el dinero, y ese no es el motivo principal. A alguien con depresión se la atiende porque la tiene.

## Problemas
### De desviaciones a días
Un programa logra 0.20 desviaciones estándar en días trabajados. La desviación es de 12 días al mes. ¿Cuántos días más se trabajan?
:::respuesta 2.4
Correcto.
:::
:::si 60
Dividiste. Se multiplica.
:::
:::si 0.2
Falta pasarlo a días.
:::
:::pista
$0.20\cdot12$.
:::
:::solución
$0.20\cdot12=2.4$.
:::
### Costo por día
La atención cuesta 240 soles por persona. Agrega 2 días de trabajo al mes durante 6 meses. ¿Cuántos soles cuesta cada día de más?
:::respuesta 20
Correcto.
:::
:::si 120
Contaste un solo mes.
:::
:::si 40
Dividiste entre los meses. Son 2 días en cada uno.
:::
:::pista
¿Cuántos días son en total?
:::
:::solución
$240/(2\cdot6)=20$.
:::
### A quién ofrecerlo
Un proyecto de emprendimiento quiere dar terapia a sus 500 participantes. ¿Qué recomiendas?
:::opciones
- Aplicar un cuestionario breve, ofrecerla a quienes tienen síntomas y tener adónde derivar los casos graves :: Correcto. El efecto se midió en gente con síntomas, y un caso grave no se puede dejar sin atención.
- Darla a todos por igual :: Para quien está bien, la revisión no dice nada.
- No darla, porque no es un proyecto de salud :: Puede ser lo que impide que lo demás funcione.
:::
:::pista
¿En quiénes se midió el efecto?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El promedio reúne programas muy distintos.** El tuyo puede dar menos o más.
- **En los trastornos graves,** el efecto en el trabajo viene de combinar medicación y acompañamiento, con pocos estudios. Según el método de cálculo, no siempre se distingue de cero.
- **No es una guía de tratamiento.** Los casos se atienden con personal de salud.

## Para el informe
:::anota
"Atender la depresión {1:mejora los síntomas y también el trabajo}. {2:Aquí equivaldría a 1.6 días más al mes por persona}. {3:Proponemos ofrecerlo a quienes tengan síntomas, con derivación para los casos graves}."
1 arriba | según 39 programas
2 abajo | traducido a algo que se entiende
3 abajo | cómo hacerlo bien
:::

## Dónde leerlo
- Lund y otros, 2024, <a href="https://nber.org/system/files/working_papers/w32423/w32423.pdf" target="_blank" rel="noreferrer">The Effects of Mental Health Interventions on Labor Market Outcomes in Low- and Middle-Income Countries</a>, en inglés.
