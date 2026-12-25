---
en: Peruvian survey of budgetary programs
simbolos: []
alias: [enapres, encuesta nacional de programas presupuestales, encuesta de programas estratégicos, indicadores de programas presupuestales, seguridad ciudadana encuesta]
preguntas: ["¿Para qué sirve la ENAPRES?", "¿De dónde salen los datos de agua y de inseguridad por departamento?"]
respuesta: "Es la encuesta del INEI que mide los indicadores de los programas del Estado, como agua, identidad y seguridad. Da resultados por departamento."
formula: |
  $$\hat p=\n{1}{W_u}\,\n{2}{\hat p_u}+\n{3}{W_r}\,\hat p_r$$
  1 abajo | parte urbana de la población
  2 arriba | porcentaje urbano
  3 abajo | parte rural, que en la muestra está inflada
  lee | cada área pesa lo que es en el país, no lo que es en la muestra.
figura: enapres
confunde:
  - [enaho, "**\"Para cualquier dato de hogares se usa la ENAHO.\"** Es falso: la victimización o el acceso a servicios con detalle rural están en la ENAPRES. La ENAHO mide ingresos, gastos y pobreza. Se elige según el tema y el nivel que pide el estudio."]
---
## La idea
El Estado reparte buena parte de su presupuesto por programas: agua rural, seguridad ciudadana, identidad. Cada uno promete mejorar un indicador. Desde 2010, la ENAPRES visita hogares para medirlos.

Estos son los datos de 2023, según su ficha técnica:

| Dato | ENAPRES 2023 |
|:--|:--|
| Muestra | 44 000 viviendas en 4539 conglomerados |
| Urbano | 28 624 viviendas, 8 por conglomerado |
| Rural | 15 376 viviendas, 16 por conglomerado |
| Resultados | País, urbano y rural, regiones naturales y departamentos |
| Fuera de la muestra | Cuarteles, cárceles, hospitales, hoteles |

**El 35 % de las viviendas de la muestra es rural.** En el país es bastante menos. Se visita más gente del campo a propósito, para que el dato rural de cada departamento alcance. Por eso, **sin el factor de expansión el resultado nacional sale mal.**

**Cada tema tiene su base.** La victimización se pregunta a personas de 15 años a más, y se publica solo para el área urbana. El agua se mide por hogares o por personas. Antes de citar un número se mira quiénes son el cien por ciento.

**Qué encuesta usar:**
- **Pobreza, ingresos, gasto:** [[enaho|ENAHO]].
- **Anemia, fecundidad, violencia:** [[endes|ENDES]].
- **Empleo por ciudad:** [[epen|EPEN]].
- **Servicios, seguridad, programas del Estado:** ENAPRES.

## Un ejemplo resuelto
Son datos inventados. El 90 % de los hogares urbanos y el 60 % de los rurales tiene agua por red. El 80 % de los hogares del país es urbano.
:::anota
$$\n{1}{0.80}\cdot90+0.20\cdot60=84\,\%$$
1 abajo | la parte del país
:::
Si promedias las filas de la base, sin factor, sale
:::anota
$$\n{1}{0.65}\cdot90+0.35\cdot60=79.5\,\%$$
1 abajo | la parte de la muestra
:::
**Son 4.5 puntos de diferencia por olvidar una columna.**

## Problemas
### Internet en el país
Tiene internet el 70 % de los hogares urbanos y el 30 % de los rurales. El 80 % de los hogares es urbano. ¿Cuál es el porcentaje nacional?
:::respuesta 62
Correcto.
:::
:::si 50
Promediaste los dos porcentajes, como si hubiera la misma cantidad de hogares en cada área.
:::
:::si 56
Usaste el 65 % urbano de la muestra. Va el 80 % del país.
:::
:::pista
$0.8\cdot70+0.2\cdot30$.
:::
:::solución
$$56+6=62\,\%$$
:::
### Conglomerados rurales
En un departamento se visitan 320 viviendas rurales, 16 en cada conglomerado. ¿En cuántos lugares distintos se estuvo?
:::respuesta 20
Correcto.
:::
:::si 40
Dividiste entre 8, que es el número de las zonas urbanas.
:::
:::si 320
Esas son las viviendas. Las del mismo lugar se parecen.
:::
:::pista
320 entre 16.
:::
:::solución
$$\frac{320}{16}=20$$
Con 20 lugares, el error es bastante mayor que con 320 viviendas sueltas.
:::
### Robos en un distrito
Una municipalidad quiere saber cuántos vecinos fueron víctimas de robo y pide el dato de la ENAPRES. ¿Qué se responde?
:::opciones
- Que llega a departamento, y que haría falta una encuesta propia :: Correcto. La muestra no se diseñó para un distrito.
- Que se usen las viviendas de ese distrito :: Pueden ser ocho o ninguna.
- Que se usen las denuncias :: Solo una parte de las víctimas denuncia, y puede cambiar cada año.
:::
:::pista
¿Hasta qué nivel da resultados?
:::
:::solución
La primera. El dato del departamento sirve de referencia: [[victimizacion|victimización y denuncias]].
:::

## Cuándo no vale
- **Para un distrito o una provincia.** La muestra no alcanza.
- **Para comparar años sin revisar.** El marco viejo salió del censo de 2007, y entre 2020 y 2023 fue entrando el de 2017. Se mira la nota de cada boletín.
- **Para la pobreza.** Está pensada para otros indicadores.
- **Los datos de esta ficha son de 2023.** Para otro año se abre su ficha técnica.

## En R
```r
W <- c(urbano = .80, rural = .20); m <- c(28624, 15376); p <- c(90, 60)
round(100 * m / sum(m), 1)                                   # 65.1 34.9
c(nacional = sum(W * p), sin_factor = round(sum(m / sum(m) * p), 1))      # 84.0 79.5
```

## Para el informe
:::anota
"Fuente: {1:INEI, ENAPRES 2023}. {2:Porcentaje de hogares urbanos}. {3:Resultado con el factor de expansión de la encuesta}."
1 arriba | encuesta y año
2 abajo | quiénes son el cien por ciento
3 abajo | sin esto, el país sale más rural de lo que es
:::

## Dónde leerlo
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1969/aspectos.pdf" target="_blank" rel="noreferrer">INEI, aspectos metodológicos de la ENAPRES 2023</a>, abierto. Muestra, marco y niveles de resultados.
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/boletines/seguridad_ciudadana_jul_dic_2025.pdf" target="_blank" rel="noreferrer">INEI, seguridad ciudadana, julio a diciembre de 2025</a>, abierto. Cómo se define víctima y denuncia.
