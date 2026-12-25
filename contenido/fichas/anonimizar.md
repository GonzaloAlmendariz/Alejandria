---
en: statistical disclosure control, k-anonymity
simbolos: [k]
alias: [anonimización, anonimizar una base, datos personales, confidencialidad, k-anonimato, reidentificación, riesgo de identificación, entregar la base, datos abiertos, protección de datos, disclosure control]
preguntas: ["¿Alcanza con borrar los nombres?", "¿Cómo entrego una base sin exponer a la gente?", "¿Qué es el k-anonimato?"]
respuesta: "Es preparar una base para que nadie reconozca a una persona por la combinación de sus datos. Borrar el nombre no alcanza."
formula: |
  $$\text{riesgo}\approx\frac{1}{\n{1}{\sum_{\text{iguales}}w_j}}$$
  1 abajo | a cuántas personas de la población representan
  lee | uno entre cuántas personas de la población tienen esa misma combinación de datos.
figura: anonimizar
confunde:
  - [publicable, "**\"Quité los nombres y el DNI, así que es anónima.\"** Es falso. \"Médica, 58 años, distrito de 900 habitantes\" puede ser una sola persona. Ocultar un dato con pocos casos en una tabla cuida la precisión; aquí se cuida a la gente."]
---
## La idea
Hay tres clases de datos en una base:

- **Identificadores directos:** nombre, DNI, teléfono, dirección, coordenadas. Se borran o se guardan en otro archivo, con llave.
- **Claves indirectas:** sexo, edad, distrito, ocupación, número de hijos. Ninguna identifica sola. Juntas, sí.
- **Datos sensibles:** salud, violencia, ingreso, voto. Es lo que alguien quisiera averiguar.

**El $k$-anonimato** mide las claves indirectas: cada combinación tiene que repetirse en al menos $k$ personas de la base. Lo más común es pedir 3; con temas delicados se pide más.

Si no se cumple, hay dos arreglos:

| Qué se hace | Ejemplo | Qué se pierde |
|:--|:--|:--|
| Juntar categorías | Edad en grupos de 10 años, provincia en vez de distrito | Detalle para todos |
| Borrar un dato suelto | Se deja vacía la ocupación de esa persona | Un dato en pocas personas |

**El riesgo real es menor que $1/k$,** porque la base es una muestra. Quien busca a alguien no sabe si salió sorteado. Los pesos dicen a cuántas personas de la población representa cada combinación.

**Un grupo puede cumplir y aun así revelar.** Si las cinco mujeres de 30 a 39 años de un distrito contestaron que sufrieron violencia, no hace falta saber cuál es cuál. Por eso se mira también que haya respuestas variadas dentro del grupo.

## Un ejemplo resuelto
En una base de 1000 personas, una sola es "mujer, 58 años, médica, distrito A". Pesa 30.
:::anota
$$\text{riesgo}\approx\frac1{\n{1}{30}}=3.3\,\%$$
1 abajo | personas así en la población, según los pesos
:::

El riesgo sube mucho si alguien sabe que ella contestó la encuesta: ahí es de 100 %, porque es la única. Con edad en grupos y provincia en vez de distrito quedan 6 personas con pesos que suman 180. El riesgo baja a 0.6 %, y a uno de seis si se sabe que participó.

## Problemas
### Riesgo de una combinación
Cuatro personas de la base comparten sexo, edad, ocupación y distrito. Cada una pesa 25. ¿Cuál es el riesgo aproximado de reconocer a una, en %, para quien no sabe si participó?
:::respuesta 1 %
Correcto. Representan a 100 personas de la población.
:::
:::si 25
Ese es uno de cuatro: vale si se sabe que esa persona está en la base.
:::
:::si 4
Usaste el peso de una sola. Las cuatro comparten la combinación.
:::
:::pista
¿A cuántas personas representan entre las cuatro?
:::
:::solución
$$\frac1{4\cdot25}=0.01$$
:::
### Base para el cliente
Una municipalidad pide la base de una encuesta sobre violencia, con las coordenadas de cada vivienda "para hacer un mapa". ¿Qué le entregas?
:::opciones
- El mapa ya hecho, por zonas con suficientes casos, y la base sin coordenadas :: Correcto. Resuelve lo que necesita sin exponer a nadie.
- La base con coordenadas y un acuerdo de confidencialidad :: El acuerdo no impide que alguien ubique la casa. El daño posible es grave.
- La base sin nombres y con coordenadas :: Las coordenadas llevan a la puerta. Identifican más que un nombre.
:::
:::pista
¿Para qué quiere las coordenadas?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El umbral de 3 es una costumbre.** Depende de qué daño haría que se supiera y de quién recibe la base.
- **La cuenta depende de qué claves elegiste.** Un vecino o un empleador sabe más que un desconocido.
- **Las respuestas abiertas** traen nombres, cargos y lugares. Se leen antes de entregar.
- **Anonimizar cambia los resultados.** Se comparan las tablas principales antes y después.
- **Las leyes de protección de datos** ponen sus propias condiciones, y conviene revisarlas con quien conoce el tema.
- **Las coordenadas de la vivienda** identifican más que el nombre. Qué son y cómo se usan está en [[coordenadas]].
- **Hay que decidir sobre la base entera,** y no sobre una persona. El riesgo sumado está en [[riesgo-base]].

## En R
```r
k <- ave(seq_len(nrow(d)), d$sexo, d$edad_grupo, d$provincia, d$ocupacion, FUN = length)
table(k < 3)                 # cuántas personas quedan expuestas
# el paquete sdcMicro calcula el riesgo con pesos y borra datos sueltos
```

## Para el informe
:::anota
"La base entregada {1:no incluye nombres, teléfonos ni coordenadas}. La edad va en grupos de diez años y {2:cada combinación de sexo, edad, provincia y ocupación tiene al menos cinco casos}."
1 arriba | lo directo
2 abajo | lo indirecto, con su umbral
:::

## Dónde leerlo
- <a href="https://openknowledge.fao.org/server/api/core/bitstreams/833ee200-0484-4f87-8f5c-b3fed4a3722b/content" target="_blank" rel="noreferrer">Guía de la FAO para anonimizar encuestas agrarias</a>, abierta y en inglés, con los métodos y sus límites.
- <a href="https://sdcpractice.readthedocs.io/en/latest/" target="_blank" rel="noreferrer">Guía práctica de sdcMicro</a>, abierta y en inglés, para hacerlo en R.
