---
en: death registration coverage
simbolos: ["R", "c"]
alias: [SINADEF, certificado de defunción, defunciones, subregistro de muertes, causa de muerte, mortalidad registrada]
preguntas: ["¿Suben las muertes o se registran mejor?", "¿Qué es el SINADEF?"]
respuesta: "El SINADEF reúne certificados de defunción. Entre 2016 y 2019 se certificaron cada vez más muertes, así que un aumento puede ser mejor registro y no más muertes."
formula: |
  $$\text{muertes}\approx\frac{\n{1}{R}}{\n{2}{c}}$$
  1 arriba | muertes registradas
  2 abajo | cobertura: parte que se registra
  lee | las muertes reales son cerca de las registradas divididas entre la parte que llega al registro.
figura: muertes-registradas
confunde:
  - [exceso-muertes, "**\"El registro muestra 24 % más, así que murió 24 % más gente.\"** Es falso si en esos años el registro creció. Hay que quitar primero lo que mejoró."]
---
## La idea
Desde agosto de 2016 los médicos peruanos pueden llenar el certificado de defunción por internet, en un sistema llamado **SINADEF.** Es rápido, y se usó a diario en la pandemia. Para comparar años tiene una trampa: **el sistema fue creciendo.**

- En 2016, 57.65 % de las muertes tenía certificado médico.
- En 2019, 71.6 %.
- Los hechos por internet pasaron de 29 % en 2017 a 86 % en 2020.

Si en un lugar muere la misma cantidad de gente cada año, el registro igual sube.

**La causa pide más cuidado que el total.** Un estudio en Ica encontró errores en 28 % de los certificados. Muchos ponen "paro cardiaco", que es cómo termina toda muerte y no por qué ocurrió.

## Un ejemplo resuelto
Una región inventada donde mueren 1000 personas cada año, con las coberturas nacionales:

| Año | Registradas | Cobertura |
|---|--:|--:|
| 2016 | 577 | 0.577 |
| 2019 | 716 | 0.716 |

El registro sube 24 %. Al corregir:
:::anota
$$\frac{\n{1}{716}}{\n{2}{0.716}}=1000$$
1 arriba | lo que se ve en el sistema
2 abajo | la parte que llega
:::
**Las mismas 1000 de antes.** Todo el aumento era papel que antes no se llenaba.

## Problemas
### Muertes de una provincia
Se registraron 360 muertes y se calcula que llega al registro el 60 %. ¿Cuántas hubo?
:::respuesta 600
Correcto.
:::
:::si 216
Multiplicaste. Las reales son más que las registradas.
:::
:::si 576
Agregaste el 60 %. El 60 % es de las reales, no de las registradas.
:::
:::pista
360 es el 60 % de algo.
:::
:::solución
$360/0.6=600$.
:::
### Antes y después
En 2016 se registraron 300 con cobertura de 0.5. En 2019, 440 con cobertura de 0.8. ¿Cuántas muertes más, o menos, hubo en 2019?
:::respuesta -50
Correcto.
:::
:::si 140
Restaste las registradas. La cobertura cambió mucho.
:::
:::pista
Corrige cada año antes de restar.
:::
:::solución
$440/0.8=550$ y $300/0.5=600$. Hubo 50 menos.
:::
### Región sin muertes por diabetes
En una región casi no aparecen muertes por diabetes y sí muchas por "paro cardiorrespiratorio". ¿Qué se piensa primero?
:::opciones
- Que la causa se está llenando mal :: Correcto. El paro es el final de cualquier muerte.
- Que la gente no tiene diabetes :: Puede tenerla y no figurar.
- Que el corazón es el gran problema :: El paro no dice que la enfermedad fuera del corazón.
:::
:::pista
¿Qué causa pondría alguien apurado?
:::
:::solución
La primera. Primero se mira qué parte de las causas es poco útil. Si es alta, no se comparan causas entre regiones.
:::

## Cuándo no vale
- **La cobertura no es igual en todas partes.** En zonas rurales y en casa se pierde más. La cifra nacional no corrige una provincia.
- **Los últimos meses están incompletos.** Hay certificados que llegan tarde. Se dejan fuera o se avisa.
- **Lugar de muerte y lugar donde vivía.** Quien muere en un hospital de la capital puede ser de otra región.

## Para el informe
:::anota
"Las muertes registradas subieron 24 %. {1:En esos años la cobertura pasó de 58 a 72 %}, así que {2:no hay evidencia de que haya muerto más gente}."
1 arriba | qué más cambió
2 abajo | lo que se puede decir
:::

## Dónde leerlo
- <a href="https://alicia.concytec.gob.pe/vufind/Record/REVUNMSM_a3dfda7a218963eb2c3476055a317edb/Details" target="_blank" rel="noreferrer">Cobertura de defunciones con certificación médica en el Perú, 2012 a 2019</a>. Se leyó el resumen.
- <a href="https://scielosp.org/pdf/rpmesp/2018.v35n3/505-514/es" target="_blank" rel="noreferrer">El SINADEF y sus primeros años</a>, Revista Peruana de Medicina Experimental y Salud Pública, 2018.
