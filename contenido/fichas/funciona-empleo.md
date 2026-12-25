---
en: what works, active labor market policies, cost per additional job
simbolos: ["C", "E"]
alias: [qué funciona en empleo, programas de empleo, capacitación laboral, inserción laboral, subsidio al salario, costo por empleo, ALMP, vocational training, wage subsidy, desplazamiento]
preguntas: ["¿Sirven los cursos para conseguir trabajo?", "¿Cuánto cuesta cada empleo que logra un programa?", "El programa dice que 60 % consiguió trabajo, ¿es bueno?"]
respuesta: "En promedio, de cada cien personas que pasan por estos programas, unas dos consiguen un empleo que no habrían tenido. El costo se divide entre esas dos."
formula: |
  $$\text{costo por empleo}=\frac{\n{1}{C}}{\n{2}{E}}$$
  1 arriba | lo que cuesta cada participante
  2 abajo | el aumento del empleo, no el empleo
  lee | el costo por participante, dividido entre el aumento de la proporción con empleo.
figura: funciona-empleo
confunde:
  - [indicadores, "**\"El 60 % de los egresados trabaja: el curso funciona.\"** Es falso. Mucha gente habría encontrado trabajo sin el curso. Cuenta la diferencia con un grupo parecido que no lo llevó."]
  - [costo-efectividad, "Es el mismo cociente, con un resultado que se cuenta en personas."]
---
## La idea
Un programa capacita a jóvenes y seis meses después 60 de cada 100 trabajan. Suena bien, hasta que se mira a un grupo igual que no llevó el curso: allí trabajan 57. **El curso logró 3.**

Una revisión de experimentos en países de ingresos bajos y medios encontró, en 9 evaluaciones de capacitación laboral, un aumento promedio de 2.3 puntos. Una actualización con 24 experimentos llegó a casi lo mismo: 2 puntos en el estudio del medio.

- $C$ | **Lo que cuesta cada participante,** con todo incluido. |
- $E$ | **Lo que subió la proporción con empleo** gracias al programa. Se escribe como proporción: 3 puntos son 0.03. |

| Tipo de programa | Lo que se vio |
|:--|:--|
| **Capacitación** | Cerca de 2 puntos de empleo. Entre 17 000 y 60 000 dólares por cada empleo que no habría existido |
| **Subsidio al salario** | Más empleo mientras dura. Al acabarse, el efecto se va |
| **Ayuda para buscar** y presentar gente a empresas | Muy barata, con efecto chico y pocas veces claro |

La revisión considera más prometedor ayudar a la gente a **mudarse** adonde hay trabajo, apoyar a las empresas con los trámites de contratar y preparar para un sector con vacantes.

## Un ejemplo resuelto
Un curso cuesta 3000 soles por persona y sube el empleo 2 puntos. Cifras inventadas.
:::anota
$$\frac{\n{1}{3000}}{\n{2}{0.02}}=\n{3}{150\,000}$$
1 arriba | soles por participante
2 abajo | dos de cada cien
3 arriba | soles por empleo logrado
:::
El programa pagó 100 cursos para que dos personas más trabajaran. Puede valer la pena si esos empleos duran y pagan bien. La cuenta obliga a preguntarlo.

**Lo que se espera y lo que ocurre.** En Turquía preguntaron antes de evaluar. Los participantes esperaban que el curso subiera el empleo 32 puntos. Los funcionarios, 24. Subió 2.

## Problemas
### El costo de cada empleo
Un curso cuesta 1800 soles por persona. Al año trabaja el 60 % de quienes lo llevaron y el 57 % de un grupo elegido por sorteo que no lo llevó. ¿Cuántos soles cuesta cada empleo que el curso logró?
:::respuesta 60000
Correcto.
:::
:::si 3000
Dividiste entre todos los que trabajan. 57 de cada 100 habrían trabajado igual.
:::
:::si 3157.89
Usaste el empleo del grupo sin curso.
:::
:::si 600
Usaste 3 en lugar de 0.03.
:::
:::pista
¿Cuántos más trabajan, de cada 100?
:::
:::solución
$0.60-0.57=0.03$ y $1800/0.03=60\,000$.
:::
### Empleos que cambian de mano
En una ciudad chica, un programa de 2000 soles por persona capacita a 100. Cinco consiguen un puesto que no habrían tenido, y tres de esos puestos los habría ocupado otra persona. ¿Cuántos soles cuesta cada empleo de más **en la ciudad**?
:::respuesta 100000
Correcto. Quedan dos empleos de más.
:::
:::si 40000
Contaste los cinco. Para la ciudad, tres de ellos solo cambiaron de persona.
:::
:::si 66666.67
Dividiste entre los tres que cambiaron de mano.
:::
:::pista
¿Cuántos empleos hay ahora en la ciudad que antes no había?
:::
:::solución
$100\cdot2000=200\,000$ soles y $5-3=2$ empleos: $200\,000/2=100\,000$.
:::
### Cuánta gente hace falta
Un cliente quiere evaluar un curso con 200 personas por grupo. ¿Qué le dices?
:::opciones
- Que con esa muestra no se distinguiría un efecto de 2 puntos :: Correcto. La revisión calcula cerca de 6400 personas por grupo cuando trabaja el 13 % de quienes no llevan el curso. Conviene medir también horas, ingresos o contrato.
- Que está bien, porque es un sorteo :: El sorteo evita comparar grupos distintos. No vuelve grande a la muestra.
- Que evalúe solo a los que terminaron el curso :: Quienes terminan suelen ser los que más trabajo tenían ya a la mano.
:::
:::pista
¿Qué tamaño de efecto es razonable esperar?
:::
:::solución
La primera. Se ve en [[emd|efecto mínimo detectable]] y en [[efecto-esperable|efecto que se puede esperar]].
:::

## Cuándo no vale
- **El empleo no es lo único.** Un curso puede no crear empleos y mejorar el sueldo o pasar a la gente a un trabajo con contrato.
- **Con un efecto cercano a cero, el costo por empleo se dispara** y su margen es enorme. Se informa también cuántos empleos por cada 100 000 soles.
- **Un promedio de 2 puntos junta programas muy distintos.** Alguno logró bastante más.
- **Lo que se midió al año puede desaparecer a los tres.**

## Para el informe
:::anota
"Seis de cada diez egresados trabajan. {1:Entre jóvenes parecidos que no llevaron el curso, 57 de cada 100}. El programa explica {2:3 empleos por cada 100 participantes}, y {3:cada uno costó 60 000 soles}."
1 arriba | con quién se compara
2 abajo | lo que se le puede atribuir
3 abajo | lo que ayuda a decidir
:::

## Dónde leerlo
- McKenzie, 2017, <a href="https://openknowledge.worldbank.org/server/api/core/bitstreams/5cb24e46-44c3-58e5-99fb-3c1a067eb034/content" target="_blank" rel="noreferrer">How Effective Are Active Labor Market Policies in Developing Countries?</a>, en inglés. Trae los costos por empleo y lo que la gente esperaba.
- McKenzie, <a href="https://blogs.worldbank.org/en/impactevaluations/iron-law-almps-offer-program-100-people-maybe-2-get-jobs" target="_blank" rel="noreferrer">The iron law of ALMPs</a>, en inglés. Es la actualización con 24 experimentos.
