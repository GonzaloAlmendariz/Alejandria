---
en: Peruvian household targeting system
simbolos: [IFH]
alias: [sisfoh, clasificación socioeconómica, CSE, padrón general de hogares, índice de focalización de hogares, IFH, ule, proxy means test, focalización de hogares]
preguntas: ["¿Cómo decide el Estado quién es pobre?", "¿Es lo mismo pobre según el SISFOH que según la ENAHO?"]
respuesta: "Es el sistema que clasifica a cada hogar como pobre extremo, pobre o no pobre para entrar a programas sociales. Suma puntos y revisa registros."
formula: |
  $$\text{IFH}=\n{1}{\sum_j}\n{2}{c_j}\,\n{3}{x_j}<\n{4}{U}$$
  1 arriba | sobre cada característica del hogar
  2 abajo | puntos que da
  3 arriba | 1 si la tiene, 0 si no
  4 abajo | umbral de su zona
  lee | si los puntos del hogar no llegan al umbral de su zona, se clasifica como pobre.
figura: sisfoh
confunde:
  - [pobreza, "**\"Si el SISFOH dice que es pobre, su gasto está bajo la línea de pobreza.\"** Es falso: nadie midió su gasto. La otra ficha mide pobreza con una encuesta que pregunta cada gasto. Aquí se adivina a partir de la casa, los bienes y los registros."]
---
## La idea
Preguntar a cada hogar todo lo que gasta toma horas. Un programa social no puede hacerlo con millones. El SISFOH usa señales que se ven rápido: el piso, el techo, el agua, la cocina, la educación, el seguro.

**La clasificación tiene dos partes:**
1. **Registros.** Se mira si alguien del hogar tiene seguro privado, vehículo, ingresos altos en planilla o un consumo de luz alto. Con uno de esos, el hogar queda como no pobre.
1. **Puntos.** Si no aparece nada, se suma el Índice de Focalización de Hogares, IFH. Se compara con un umbral que cambia según la zona. Los puntos y los umbrales salen de comparar con la ENAHO.

**Se pide en la municipalidad,** en la Unidad Local de Empadronamiento, y un trabajador visita la casa. La clasificación vence: a los 4 años en zona urbana, 6 en rural y 8 en pueblos indígenas de la Amazonía.

**Se equivoca hacia los dos lados.** En 2022, la Contraloría informó que 79 975 hogares figuraban como pobres o pobres extremos con alguien afiliado a un seguro privado. También encontró 40 701 solicitudes atendidas fuera de plazo.

**Para un estudio:** el padrón es una buena lista de hogares para sortear, si se dice que solo están los que pidieron su clasificación. **No sirve para decir cuánta pobreza hay.** Para eso está la encuesta.

## Un ejemplo resuelto
Son puntos inventados. En esta zona el umbral es 40.

| Característica | Puntos | Hogar A | Hogar B |
|:--|--:|:--|:--|
| Piso de cemento | 12 | Sí | Sí |
| Agua dentro de la casa | 10 | Sí | Sí |
| Refrigeradora | 15 | No | Sí |
| Jefe con secundaria | 9 | Sí | Sí |

:::anota
$$\text{A: }12+10+9=\n{1}{31}\qquad\text{B: }12+10+15+9=\n{2}{46}$$
1 abajo | menos de 40: pobre
2 abajo | no pobre
:::
**Una refrigeradora los separa.** Si es vieja y regalada, el hogar B pierde el programa sin gastar un sol más que A. Y si el hijo de A consigue un trabajo con seguro privado, A pasa a no pobre sin mirar los puntos.

## Problemas
### Puntos de un hogar
Un hogar tiene piso de cemento (12 puntos) y agua (10), y el jefe terminó secundaria (9). No tiene cocina a gas (7). ¿Cuántos puntos suma?
:::respuesta 31
Correcto.
:::
:::si 38
Sumaste la cocina, que no tiene.
:::
:::si 7
Esos son los puntos que le faltan.
:::
:::pista
Solo suman las características que sí tiene.
:::
:::solución
$$12+10+9=31$$
:::
### Vencimiento
Un hogar rural fue clasificado en 2021. ¿En qué año vence?
:::respuesta 2027 0.5
Correcto. Son seis años.
:::
:::si 2025
Ese sería el plazo urbano, de cuatro años.
:::
:::si 2029
Ese es el plazo de ocho años, de pueblos indígenas de la Amazonía.
:::
:::pista
En zona rural son 6 años.
:::
:::solución
$$2021+6=2027$$
Hasta entonces, la base puede decir "pobre" de un hogar que ya cambió.
:::
### Pobreza de un distrito
En el padrón, el 62 % de los hogares de un distrito es pobre. ¿Se puede decir que la pobreza es de 62 %?
:::opciones
- No: están sobre todo los hogares que pidieron clasificarse :: Correcto. Quien no espera un programa no lo pide, y falta en la cuenta.
- Sí, porque es un registro y no una muestra :: Un registro incompleto tiene el mismo problema que una muestra mal elegida.
- Sí, si la clasificación está vigente :: Que esté vigente no agrega a los que nunca la pidieron.
:::
:::pista
¿Quién se inscribe?
:::
:::solución
La primera. Para un distrito se usa el mapa de pobreza: [[areas|áreas pequeñas]].
:::

## Cuándo no vale
- **Como medida de pobreza.** Clasifica hogares para programas.
- **Como lista completa de hogares.** Faltan los que no se inscribieron: [[cobertura-registro|cobertura de un padrón]].
- **Para saber si un programa sirvió.** El hogar cambia de piso, deja de ser pobre en el índice y sigue gastando igual.
- **Las reglas cambian.** Hubo cambios en 2010, 2014 y 2016, y se prepara otro. Se dice con cuál se trabajó.

## En R
```r
pts <- c(piso = 12, agua = 10, refri = 15, secundaria = 9)
A <- c(1, 1, 0, 1); B <- c(1, 1, 1, 1)
ifh <- c(A = sum(pts * A), B = sum(pts * B)); ifh              # 31 46
ifelse(ifh < 40, "pobre", "no pobre")
```

## Para el informe
:::anota
"Los hogares se sortearon del {1:Padrón General de Hogares}, {2:que incluye a quienes solicitaron su clasificación}. {3:"Pobre" se refiere a la clasificación del SISFOH y no al gasto del hogar}."
1 arriba | la lista
2 abajo | quiénes faltan
3 abajo | qué significa la palabra
:::

## Dónde leerlo
- <a href="https://pulitzercenter.org/es/stories/los-adultos-mayores-que-el-algoritmo-no-ve-las-fallas-del-sistema-que-define-la-pobreza-en" target="_blank" rel="noreferrer">Investigación de Salud con lupa</a>, abierta. Cómo se calcula, los cambios de reglas y casos de personas excluidas.
- <a href="https://gestion.pe/peru/contraloria-general-de-la-republica-86-mil-hogares-fueron-considerados-pobres-o-pobres-extremos-sin-que-les-corresponda-midis-ministerio-de-desarrollo-e-inclusion-social-noticia/" target="_blank" rel="noreferrer">Gestión, sobre el informe de la Contraloría</a>. Las cifras de hogares mal clasificados.
- <a href="https://elperuano.pe/noticia/169579-sisfoh-brinda-informacion-sobre-como-obtener-la-clasificacion-socioeconomica-de-su-hogar" target="_blank" rel="noreferrer">El Peruano</a>. Trámite y plazos. Las páginas del ministerio no abrieron, y no se leyó la norma.
