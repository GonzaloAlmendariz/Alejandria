---
en: prison survey, inmate survey
simbolos: []
alias: [encuesta en cárceles, encuesta a internos, censo penitenciario, población penitenciaria, establecimientos penitenciarios, inmate survey, prison survey]
preguntas: ["¿Cómo se encuesta en una cárcel?", "¿Las encuestas de hogares incluyen a las personas presas?"]
respuesta: "Es una encuesta en dos pasos: aceptan los penales y después, los internos. La respuesta final multiplica las dos tasas. Las encuestas de hogares no incluyen a esta población."
formula: |
  $$\text{TR}=\n{1}{t_1}\cdot\n{2}{t_2}$$
  1 abajo | penales que aceptan
  2 abajo | internos que aceptan
  lee | la tasa de respuesta es la de los penales multiplicada por la de los internos.
figura: encuesta-carceles
confunde:
  - [tasas, "**\"Contestó el 70 % de los internos, esa es la tasa.\"** Es falso si algunos penales no dejaron entrar. Sus internos nunca pudieron contestar y también cuentan. La otra ficha explica los códigos de una sola etapa."]
---
## La idea
La ENAHO y casi todas las encuestas de hogares dejan fuera las viviendas colectivas: cárceles, hospitales, asilos y cuarteles. **Para hablar de quienes viven ahí hace falta un estudio propio.**

**En el Perú se hizo un censo.** En abril de 2016, el INEI entrevistó a 76 180 de los 77 086 internos de 66 penales: el 98.8 %. Los demás estaban sobre todo en audiencias o en citas médicas.

**En otros países se sortea.** La encuesta de 2016 de Estados Unidos eligió primero penales y después personas. Aceptó el 98.4 % de los penales y el 70 % de los internos.

**Tres cosas cambian allí dentro:**
1. **Entrar depende de la autoridad.** En esa encuesta, a 2376 personas elegidas el propio penal no permitió entrevistarlas.
1. **Decir que no tiene que ser posible.** Quien está preso puede creer que negarse le traerá problemas, o que aceptar le ayudará en su caso. Se le aclaran las dos cosas antes de empezar.
1. **Quién pregunta pesa mucho.** Si entrevista un trabajador del penal, nadie contará un maltrato.

La lista de internos cambia cada día. Se pide la de esa misma mañana y se sortea de ella.

## Un ejemplo resuelto
Con los datos de Estados Unidos:
:::anota
$$\n{1}{0.984}\cdot\n{2}{0.700}=68.9\,\%$$
1 abajo | 364 penales
2 abajo | 24 848 internos
:::
**Con penales que casi siempre aceptan, la tasa final se parece a la de los internos.** Si hubiera aceptado la mitad de los penales, con las mismas personas dispuestas, sería 35 %.

**Los que se niegan no son iguales al resto.** Un penal con problemas tiene más motivos para no abrir la puerta. Por eso se informa cuáles no participaron.

## Problemas
### Respuesta en dos etapas
De 50 penales elegidos aceptan 40. En ellos se eligió a 2500 internos y contestaron 1500. ¿Cuál es la tasa de respuesta final, en porcentaje?
:::respuesta 48
Correcto.
:::
:::si 60
Esa es solo la de los internos. Faltan los diez penales que no aceptaron.
:::
:::si 70
Promediaste 80 y 60. Las etapas van una después de otra, así que se multiplican.
:::
:::pista
$0.8\cdot0.6$.
:::
:::solución
$$0.8\cdot0.6=48\,\%$$
:::
### Lo más que podría ser
En una cárcel hay 10 000 internos y se examinó a 9800. De ellos, 490 tenían tuberculosis. Si todos los que faltaron la tuvieran, ¿qué porcentaje del total sería?
:::respuesta 6.9
Correcto. El resultado está entre 4.9 y 6.9 %.
:::
:::si 5
Ese es el porcentaje entre los examinados.
:::
:::si 7
Sumaste 2 puntos al 5 %. La base cambia: ahora son los 10 000.
:::
:::pista
$490+200$ entre 10 000.
:::
:::solución
$$\frac{690}{10\,000}=6.9\,\%$$
:::
### Maltrato que nadie reporta
Un estudio pregunta por maltrato del personal en tres penales. Las entrevistas las hacen trabajadores de esos penales. El 1 % reporta maltrato. ¿Qué se hace con esa cifra?
:::opciones
- No se informa como nivel de maltrato, y se repite con encuestadores externos y un lugar privado :: Correcto. Lo que se midió es quién se atrevió a decirlo.
- Se informa, porque la muestra se sorteó :: El sorteo elige bien a las personas y no cambia a quién le contestan.
- Se multiplica por diez para corregir :: No hay ningún dato que diga por cuánto.
:::
:::pista
¿A quién se lo estaría contando?
:::
:::solución
La primera. También ayuda que la persona conteste sola en una tableta con audio, sin que nadie oiga.
:::

## Cuándo no vale
- **La población cambia rápido.** Quien estará tres semanas tiene menos probabilidad de aparecer un día cualquiera que quien estará diez años. La muestra de un día describe a los que están, y no a los que pasan.
- **Contar en un día no es contar ingresos.** Para estudiar por qué entra la gente se usa el registro de ingresos del año.
- **Grupos en aislamiento o en el hospital.** Suelen faltar, y son los que más importan en salud.
- **Menores de edad.** Tienen centros y reglas propias, con permiso de un juez o de su responsable.

## En R
```r
round(100 * c(0.984 * 0.700, 76180 / 77086), 1)      # 68.9 98.8
c(100 * (40 / 50) * (1500 / 2500), 100 * c(490, 490 + 200) / 10000)      # 48 4.9 6.9
```

## Para el informe
:::anota
"{1:Aceptaron 18 de 20 penales y el 74 % de los internos elegidos: 67 % en total}. {2:Dos penales de máxima seguridad no participaron}. {3:Las entrevistas las hicieron personas ajenas al penal}."
1 arriba | las dos etapas y su producto
2 abajo | quién falta
3 abajo | a quién le contestaron
:::

## Dónde leerlo
- <a href="https://bjs.ojp.gov/redirect-legacy/content/pub/pdf/mspi16.pdf" target="_blank" rel="noreferrer">Método de la encuesta a internos de Estados Unidos, 2016</a>, abierto. Las dos etapas y los motivos de cada falta.
- <a href="https://m.inei.gob.pe/media/MenuRecursivo/noticias/nota-de-prensa-n118-2016-inei.pdf" target="_blank" rel="noreferrer">INEI, resultados del censo penitenciario de 2016</a>, abierto. La cobertura y quiénes faltaron.
- <a href="https://proyectos.inei.gob.pe/iinei/srienaho/Descarga/DocumentosMetodologicos/2024-63/01_Ficha_Tecnica.pdf" target="_blank" rel="noreferrer">INEI, ficha técnica de la ENAHO 2024</a>, abierta. A quiénes no incluye.
