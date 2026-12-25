---
en: employee survey, staff climate survey
simbolos: [r, p]
alias: [clima laboral, encuesta a trabajadores, encuesta interna, satisfacción laboral, encuesta a servidores públicos, engagement, employee survey, staff survey]
preguntas: ["¿Hay margen de error si invité a todos?", "¿Puedo mostrar el resultado de un equipo de cinco?", "¿Qué dicen los que no contestaron?"]
respuesta: "Es una encuesta a todo el personal. Al invitar a todos no hay error por sorteo: queda la duda de los que callaron. Ningún resultado debe delatar a alguien."
formula: |
  $$\n{1}{r\,p}\ \le\ P\ \le\ r\,p+\n{2}{(1-r)}$$
  1 abajo | si ninguno de los que callaron está conforme
  2 arriba | los que no contestaron, todos conformes
  lee | el porcentaje de todos está entre lo que se sabe y lo que se sabe más los que faltan.
figura: clima-laboral
confunde:
  - [no-responde, "**\"Contestó el 80 % y el margen de error es de 3 puntos.\"** Es falso. El margen mide el azar de un sorteo, y aquí no hubo sorteo. Lo que falta es saber de quienes no contestaron. La otra ficha explica ese sesgo cuando además hay una muestra."]
---
## La idea
Una empresa o un ministerio invita a todos sus trabajadores. Cambian tres cosas frente a una encuesta común:

**No hay sorteo, así que no hay margen de error de muestreo.** Lo que hay es gente que no contestó. Lo honesto es mostrar entre qué valores puede estar la cifra, y comparar la respuesta por área y antigüedad.

**La confianza decide los datos.** Si alguien cree que su jefe sabrá qué puso, contesta lo que conviene. Por eso:

- No se muestran resultados de grupos chicos. La oficina de personal del gobierno de Estados Unidos pide **al menos 10 respuestas**, y más si se cruzan varios datos.
- Se cuida la resta: si publicas el área completa y todos sus equipos menos uno, ese se calcula solo.
- Conviene que la haga alguien de afuera.

**El medio cambia el resultado.** En Rumania se encuestó a unos 6000 funcionarios, sorteando si era en persona o por internet. En promedio, por internet contestó el 54 % y en persona, el 86 %. El promedio nacional cambió poco. Al ordenar 50 instituciones, 37 cambiaron de quinto en la nota de gestión según el medio.

## Un ejemplo resuelto
Son datos inventados. En un área de 30 personas contestan 24, y 18 están conformes: 75 %.
:::anota
$$\frac{\n{1}{18}}{30}=60\,\%\qquad\frac{\n{2}{18+6}}{30}=80\,\%$$
1 arriba | si los seis que callaron no están conformes
2 arriba | si los seis lo están
:::
**Entre 60 y 80 % del área está conforme.** Quien calla en estas encuestas a veces es quien peor está, y a veces quien no tuvo tiempo. Con lo que hay no se distingue.

**El año anterior fue 82 %, con respuesta parecida.** ¿Bajó? Los que contestaron pasaron de unos 20 a 18 de 24. Son dos personas. Antes de hablar de un deterioro, conviene conversar con el equipo.

## Problemas
### Mínimo posible
Contesta el 70 % del personal y el 80 % de ellos está conforme. ¿Cuál es el menor porcentaje de todo el personal que puede estar conforme?
:::respuesta 56 %
Correcto.
:::
:::si 80
Ese es el de quienes contestaron.
:::
:::si 86
Ese es el máximo, si todos los que callaron están conformes.
:::
:::pista
Supón que ninguno de los que callaron lo está.
:::
:::solución
$$0.70\cdot0.80=56\,\%$$
El máximo es $56+30=86\,\%$.
:::
### Resultado de un equipo
La gerente pide el resultado de un equipo de siete personas, "solo el promedio". Contestaron seis. ¿Qué haces?
:::opciones
- No lo entrego, y le doy el del área completa :: Correcto. Con seis personas es fácil adivinar quién puso qué, y la próxima vez nadie contestará con franqueza.
- Lo entrego, porque un promedio no tiene nombres :: Si sale muy bajo, el equipo entero queda señalado, y todos saben quién está molesto.
- Lo entrego si promete no comentarlo :: La promesa que vale es la que se hizo a quienes contestaron.
:::
:::pista
¿Qué se le dijo al personal antes de contestar?
:::
:::solución
La primera. La regla se fija y se comunica antes de aplicar la encuesta.
:::

## Cuándo no vale
- **Los valores extremos exageran.** Que ninguno de los callados esté conforme casi nunca ocurre. Sirven para saber cuánto importa lo que falta.
- **El promedio de un área no es de su jefe.** Horarios, sueldos y sedes pesan también.
- **Preguntar y no hacer nada** es peor que no preguntar. Se eligen dos o tres temas, y se cuenta qué cambió.
- **Usar el resultado para premiar jefes** arruina la medida. Empiezan a pedir buenas notas.
- **Comparar con "la industria"** depende de que hayan preguntado lo mismo, del mismo modo.
- **Se piden cortes por área, sexo y antigüedad.** Dos cortes casi iguales pueden revelar a una persona: [[dato-restado]].

## En R
```r
limites <- function(r, p) c(minimo = r * p, maximo = r * p + 1 - r)
rbind(area = limites(24 / 30, 18 / 24), problema = limites(.70, .80))     # 0.60 0.80; 0.56 0.86
publicar <- function(respuestas, minimo = 10) respuestas >= minimo
publicar(c(area = 24, equipo = 6))                                        # TRUE FALSE
```

## Para el informe
:::anota
"Contestaron {1:24 de las 30 personas del área}, y 18 están conformes. {2:No se muestran grupos con menos de 10 respuestas}."
1 arriba | personas, no solo porcentajes
2 abajo | la regla que protege a quien contestó
:::

## Dónde leerlo
- <a href="https://thedocs.worldbank.org/en/doc/8178a91d47a912be46852c85444b3ad2-0050042023/original/GAH-Part-4.pdf" target="_blank" rel="noreferrer">Banco Mundial, encuestas a servidores públicos</a>, abierto y en inglés. El experimento de Rumania y las tasas de respuesta de varios países.
- <a href="https://www.opm.gov/chcoc/latest-memos/employee-survey-playbook.pdf" target="_blank" rel="noreferrer">Oficina de personal de Estados Unidos</a>, abierto y en inglés. El mínimo de 10 y qué hacer con los resultados.
