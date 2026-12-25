---
en: absence rate, Bradford factor
simbolos: ["E", "D"]
alias: [ausentismo laboral, factor de Bradford, Bradford factor, tasa de ausentismo, faltas al trabajo, descansos médicos]
preguntas: ["¿Cómo mido las faltas del personal?", "¿Es peor faltar muchas veces o faltar muchos días?"]
respuesta: "La tasa cuenta los días perdidos. El factor de Bradford castiga las faltas repetidas: eleva al cuadrado el número de veces y lo multiplica por los días."
formula: |
  $$\text{factor}=\n{1}{E}^2\cdot\n{2}{D}$$
  1 abajo | veces que faltó en un año
  2 arriba | días que faltó en total
  lee | el factor es el número de veces al cuadrado, por los días.
figura: ausencias-personal
confunde:
  - [presencia-visitas, "Mide ausencias con visitas sin aviso. Aquí se usan los registros de la empresa, que no ven a quien marca y se va."]
---
## La idea
Dos personas faltaron cinco días en el año. Una, una semana por una operación. La otra, cinco lunes sueltos. **Los días son iguales y el efecto en el equipo, no:** la semana se pudo planear.

El factor de Bradford intenta mostrar esa diferencia. $E$ es cuántas veces faltó y $D$, cuántos días en total. Al elevar al cuadrado, las faltas sueltas pesan mucho.

**No tiene una base científica clara.** Nadie demostró que cinco faltas sueltas dañen 25 veces más que una semana. Es una regla para decidir con quién conversar primero, no un castigo.

Para mirar a toda la organización sirve más la tasa: días perdidos entre días que debían trabajarse.

## Un ejemplo resuelto
Quien faltó cinco lunes:
:::anota
$$\n{1}{5}^2\cdot\n{2}{5}=125$$
1 abajo | cinco veces
2 arriba | cinco días en total
:::
Quien faltó una semana seguida tiene $1^2\cdot5=5$.

Ahora alguien con un tratamiento médico un día al mes. Son 12 veces y 12 días: $12^2\cdot12=1728$. **El factor lo pone primero en la lista.** Por eso nunca se usa solo.

## Problemas
### Factor de una persona
Una persona faltó tres veces en el año y suma 10 días. ¿Cuál es su factor de Bradford?
:::respuesta 90
Correcto.
:::
:::si 30
Faltó elevar al cuadrado las veces.
:::
:::si 300
Elevaste al cuadrado los días.
:::
:::pista
Primero, tres al cuadrado.
:::
:::solución
$3^2\cdot10=90$.
:::
### Tasa del mes
En un mes de 25 días de trabajo, las 30 personas de una oficina suman 45 días de falta. ¿Cuál es la tasa de ausencia, en porcentaje?
:::respuesta 6
Correcto.
:::
:::si 1.5
Son los días que faltó cada persona, en promedio.
:::
:::si 150
Dividiste entre las personas. Falta contar los 25 días de cada una.
:::
:::pista
¿Cuántos días debían trabajarse entre todos?
:::
:::solución
$45/(30\cdot25)=6\,\%$.
:::
### Primero de la lista
El factor más alto es el de alguien que falta un día al mes por un tratamiento. ¿Qué se hace?
:::opciones
- Conversar y ver qué ajuste necesita :: Correcto. El factor señala a quién preguntar, no a quién sancionar.
- Sancionarlo, tiene el factor más alto :: Sería castigar una enfermedad, y puede ser ilegal.
- Nada, el factor no sirve :: Sirve para saber con quién conversar.
:::
:::pista
¿Qué sabe el factor de la causa?
:::
:::solución
La primera. La causa se averigua aparte y los datos de salud se protegen.
:::

## Cuándo no vale
- **Si faltar se castiga,** la gente va enferma, contagia y rinde menos. El número baja y el problema no.
- **Dos medios años no suman uno.** El cuadrado hace que el factor dependa del plazo elegido.
- **Grupos con más carga de cuidado** faltan más días sueltos. Un tope igual para todos los perjudica.

## Para el informe
:::anota
"Se perdió {1:6 % de los días de trabajo}. {2:Tres áreas concentran la mitad de las faltas de un solo día}."
1 arriba | tasa, con su base
2 abajo | por área, sin nombres
:::

## Dónde leerlo
- Revista de la Academia de Ciencias de Polonia, <a href="https://journals.pan.pl//Content/128805/mainFile.pdf" target="_blank" rel="noreferrer">estudio del factor de Bradford y el costo de las ausencias</a>, en inglés. La fórmula y sus problemas. Se leyó en parte.
