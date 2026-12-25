---
en: what works, improved cookstoves
simbolos: ["u", "k"]
alias: [cocinas mejoradas, cocinas a gas, humo en la cocina, improved cookstoves, clean cooking, LPG stoves]
preguntas: ["¿Sirven las cocinas mejoradas?", "¿Por qué funcionan en el laboratorio y no en la casa?"]
respuesta: "Una cocina limpia ayuda solo en las comidas que se preparan en ella. En la India se dejó de usar, y con gas no cambió el peso al nacer."
formula: |
  $$\text{humo que queda}=1-\n{1}{u}\cdot\n{2}{k}$$
  1 arriba | parte de las comidas que se cocinan ahí
  2 abajo | humo que quita en cada una
  lee | el humo que queda es uno, menos la parte de las comidas en la cocina nueva, por el humo que quita en cada una.
figura: funciona-cocinas
confunde:
  - [fidelidad, "**\"Instalamos 1000 cocinas, así que 1000 familias respiran mejor.\"** Es falso si siguen usando la antigua. La otra ficha mide la entrega. Aquí falta además el uso."]
  - [resultado-sustituto, "Bajar el humo no asegura mejorar la salud. La otra ficha explica ese salto."]
---
## La idea
Cocinar con leña llena la casa de humo. Una cocina mejorada quita casi todo el humo en el laboratorio. **En la casa pasan otras cosas:** se raja, hay que limpiar la chimenea, no entra la olla grande y la antigua sigue ahí.

**En la India** se sorteó una cocina de barro barata entre 2651 familias y se las siguió cuatro años:

- El primer año, quien cocinaba respiraba 7.5 % menos humo. Al segundo, la diferencia ya no se distinguía de cero.
- De 14 comidas a la semana, preparaban en ella unas 3 más que el grupo sin cocina.
- Siete de cada diez tuvieron alguna rajadura.
- No cambió la salud ni el gasto en leña.

**¿Y si la cocina es buena y se usa siempre?** En otro ensayo, con 3200 embarazadas de Guatemala, India, Perú y Ruanda, se entregó cocina y gas gratis. Más del 86 % casi dejó la leña, y el humo bajó **66 %**. Aun así, los bebés pesaron 20 gramos más, una diferencia que no se distingue de cero, y la neumonía grave fue casi igual en los dos grupos.

**Son dos lecciones distintas.** La primera es de uso. La segunda, que quitar dos tercios del humo puede no bastar, porque queda el de los vecinos, la basura y la calle.

En la cuenta, $u$ es la parte de las comidas que se cocina en la nueva y $k$ el humo que quita en cada una.

## Un ejemplo resuelto
Una cocina quita el 90 % del humo en cada comida. En una casa preparan en ella 3 de 14 comidas a la semana:
:::anota
$$1-\n{1}{\tfrac{3}{14}}\cdot\n{2}{0.90}=\n{3}{0.81}$$
1 arriba | el uso
2 abajo | lo que dice el laboratorio
3 arriba | queda el 81 % del humo
:::
De un 90 % prometido se logra 19 %. **Subir el uso a 10 comidas dejaría el 36 %.** Una segunda hornilla o un técnico que repare pueden rendir más que una cocina mejor.

## Problemas
### Humo que queda
La mitad de las comidas se prepara en una cocina que quita el 80 % del humo. ¿Qué porcentaje del humo queda?
:::respuesta 60 0.1 %
Correcto.
:::
:::si 40
Es lo que se quitó.
:::
:::si 20
Sería así si todas las comidas se prepararan en ella.
:::
:::pista
$1-0.5\cdot0.8$.
:::
:::solución
$1-0.40=0.60$.
:::
### Caída del humo
En un distrito, el humo medido pasó de 80 a 28 unidades. ¿En qué porcentaje bajó?
:::respuesta 65 0.1 %
Correcto. Es parecido a lo logrado con gas en el ensayo de cuatro países.
:::
:::si 35
Es lo que queda.
:::
:::si 52
Son las unidades que bajó.
:::
:::pista
52 entre 80.
:::
:::solución
$(80-28)/80=0.65$.
:::
### Qué medir
Vas a evaluar 5000 cocinas instaladas hace un año. Solo puedes agregar una medición. ¿Cuál?
:::opciones
- Cuántas de las últimas comidas se prepararon en la nueva y cuántas en la antigua :: Correcto. Sin uso no hay nada más que buscar.
- Si la familia está satisfecha :: En la India, el 89 % la recomendaba y casi no la usaba.
- Si la cocina está instalada :: Ya se sabe, y no dice si se usa.
:::
:::pista
¿Dónde se perdió el efecto en la India?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La cuenta supone que el humo viene de la cocina.** Si llega de afuera, queda más.
- **El ensayo con gas midió peso al nacer y neumonía grave.** Puede haber otros beneficios, como quemaduras evitadas, tiempo o menos tos.
- **La cocina de la India era barata,** de unos 12 dólares. Otras duran más.

## Para el informe
:::anota
"La cocina quita el 90 % del humo cuando se usa. {1:Se usa en 3 de cada 14 comidas}, por lo que {2:queda cerca del 80 % del humo}. {3:Antes de instalar más, proponemos reparar las que hay y averiguar por qué se dejan}."
1 arriba | el dato que decide
2 abajo | el resultado en la casa
3 abajo | qué conviene hacer
:::

## Dónde leerlo
- Hanna, Duflo y Greenstone, <a href="https://www.hks.harvard.edu/sites/default/files/centers/cid/files/publications/faculty-working-papers/241_HannaDufloGreenstone.pdf" target="_blank" rel="noreferrer">Up in Smoke</a>, en inglés. Es el estudio de la India.
- Ensayo HAPIN, sobre <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9710426" target="_blank" rel="noreferrer">el peso al nacer</a> y sobre <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10768798" target="_blank" rel="noreferrer">la neumonía</a>, en inglés.
