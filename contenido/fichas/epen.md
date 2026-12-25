---
en: Peruvian permanent employment survey
simbolos: []
alias: [epen, encuesta permanente de empleo nacional, epe, empleo por ciudades, desempleo por departamento]
preguntas: ["¿Uso la EPEN o la ENAHO para empleo?", "¿Hay datos de desempleo por ciudad en el Perú?"]
respuesta: "Es la encuesta del INEI dedicada al empleo. Su muestra es varias veces la de la ENAHO y por eso da resultados por ciudad."
formula: |
  $$\frac{\text{margen}_A}{\text{margen}_B}\approx\n{1}{\sqrt{\frac{n_B}{n_A}}}$$
  1 abajo | la raíz: cuatro veces más muestra, la mitad de margen
  lee | el margen baja con la raíz de la muestra, si los dos diseños se parecen.
figura: epen
confunde:
  - [enaho, "**\"La EPEN tiene más muestra, así que es mejor para todo.\"** Es falso: solo pregunta por empleo. No mide gasto ni pobreza. La ENAHO junta todo en un hogar, con menos muestra."]
---
## La idea
El desempleo es un porcentaje chico y se quiere saber por ciudad y cada tres meses. Eso pide mucha muestra. La EPEN se hace para eso, y solo pregunta por trabajo.

| | EPEN 2023 | ENAHO 2024 |
|:--|:--|:--|
| Viviendas en el año | 134 368 | 36 594 |
| Viviendas juntas | Segmentos de 4 | Conglomerados más grandes |
| Edad | 14 años a más | Todas |
| Cada año | País, departamentos y ciudades | País y departamentos |
| Cada trimestre | País y ciudades | País, urbano y rural |
| Tema | Empleo e ingreso del trabajo | Empleo, gasto, pobreza, salud y educación |

**En Lima sale cada mes** el resultado de los [[trimestre-movil|tres últimos meses]], con unas 4800 viviendas.

**Cuidado con las series largas.** Las cifras de Lima de 2019 a 2021 vienen de otra encuesta, la EPE. Las de 2022 en adelante, de la EPEN. Un salto entre 2021 y 2022 puede venir del cambio de encuesta, además de la pandemia.

**Las dos encuestas no dan el mismo número.** Tienen distinta muestra y cuestionario. En un informe se usa una sola fuente para toda la serie, y se dice cuál.

## Un ejemplo resuelto
Con $n_A=134\,368$ y $n_B=36\,594$:
:::anota
$$\sqrt{\frac{\n{1}{36\,594}}{\n{2}{134\,368}}}=0.52$$
1 arriba | ENAHO
2 abajo | EPEN
:::
**El margen de la EPEN sería cerca de la mitad.** Si con la ENAHO un porcentaje tiene un margen de 1 punto, con la EPEN tendría 0.5. Es una idea general: el margen exacto depende del diseño de cada una y sale del programa.

## Problemas
### Margen con cuatro veces más muestra
Una encuesta de 9000 viviendas da un margen de 2 puntos. Otra, con el mismo diseño, tiene 36 000. ¿Cuál es su margen?
:::respuesta 1
Correcto.
:::
:::si 0.5
Dividiste entre 4. El margen baja con la raíz.
:::
:::si 4
Con más muestra, el margen baja.
:::
:::pista
$\sqrt{9000/36\,000}=0.5$.
:::
:::solución
$$2\cdot\frac12=1$$
:::
### Muestra de un mes
Un trimestre de Lima usa 4800 viviendas, repartidas por igual. ¿Cuántas se visitan en un mes?
:::respuesta 1600
Correcto.
:::
:::si 400
Dividiste entre 12. Las 4800 son de un trimestre.
:::
:::si 14400
Multiplicaste. Las 4800 ya son de los tres meses.
:::
:::pista
Un trimestre tiene tres meses.
:::
:::solución
$$\frac{4800}3=1600$$
Con un solo mes, el margen del desempleo sería bastante mayor. Por eso se publican tres juntos.
:::
### Informalidad y pobreza
Un estudio cruza el trabajo informal con la pobreza del hogar. ¿Qué encuesta se usa?
:::opciones
- La ENAHO, porque tiene las dos cosas en el mismo hogar :: Correcto. Para cruzar dos datos, los dos tienen que estar en la misma base.
- La EPEN, porque tiene más muestra :: No pregunta por el gasto, y sin gasto no hay pobreza monetaria.
- La EPEN para la informalidad y la ENAHO para la pobreza :: Son hogares distintos. No se puede saber qué informales son pobres.
:::
:::pista
¿Qué encuesta mide el gasto?
:::
:::solución
La primera. Si solo hiciera falta la informalidad por ciudad, convendría la EPEN.
:::

## Cuándo no vale
- **Para pobreza, gasto o salud.** No los pregunta.
- **Para un distrito.** Llega a ciudades y departamentos.
- **Para juntarla con la EPE sin avisar.** Son dos encuestas.
- **La regla de la raíz** supone diseños parecidos. Si una entrevista a más gente por lugar, gana menos de lo que parece: [[deff|efecto de diseño]].

## En R
```r
n <- c(EPEN = 134368, ENAHO = 36594)
round(sqrt(n[["ENAHO"]] / n[["EPEN"]]), 2)                   # 0.52
2 * sqrt(9000 / 36000)                                       # 1
```

## Para el informe
:::anota
"Fuente: {1:INEI, EPEN, trimestre de julio a setiembre}. {2:Población de 14 años a más}. {3:La serie no se compara con la de la EPE, que terminó en 2021}."
1 arriba | encuesta y periodo
2 abajo | la edad que cuenta
3 abajo | el aviso
:::

## Dónde leerlo
- <a href="https://proyectos.inei.gob.pe/iinei/srienaho/Descarga/FichaTecnica/887-Ficha.pdf" target="_blank" rel="noreferrer">INEI, ficha técnica de la EPEN 2023</a>, abierta. Muestra, segmentos y niveles de resultados.
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/boletines/01-informe-tecnico-empleo-ene-dic-2025.pdf" target="_blank" rel="noreferrer">INEI, empleo en Lima, 2025</a>, abierto. Qué años vienen de cada encuesta.
