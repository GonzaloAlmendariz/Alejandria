---
titulo: "El diseño de 30 por 7"
anio: 1982
lugar: África occidental y otros países
capitulos: [6]
fichas: [deff, conglomerados]
linea: 'Para saber cuánta gente estaba vacunada bastaban 210 niños. El número sale de un efecto de diseño de 2.'
---
Para estimar qué parte de los niños está vacunada, con una muestra simple y un margen de 10 puntos, el cálculo da 96.04 y el programa usó 96. Pero nadie tiene una lista de todos los niños de un país, y visitar 96 lugares para ver a un niño en cada uno es muy costoso.

Las encuestas de vacunación contra la viruela en África occidental, en 1968 y 1969, ya iban por [[conglomerados|conglomerados]]. El programa de inmunización de la Organización Mundial de la Salud siguió ese camino. Se eligen 30 lugares. En cada uno se sortea una casa y se sigue por la más cercana hasta juntar siete niños.

El siete sale de un cálculo. Los niños de un mismo lugar se parecen: si pasó la brigada, pasó para casi todos. Se supuso que eso duplicaba la [[varianzas|varianza]]. El doble de 96 es 192, y entre 30 lugares son 6.4. Se redondeó a siete, y salen 210.

En 1982 Ralph Henderson y T. Sundaresan revisaron 60 encuestas de 25 países. El [[deff|efecto de diseño]] solía estar entre 1.5 y 2.5. El 83 % de los resultados cumplía con los 10 puntos y ninguno pasaba de 13.

## Idea principal
El efecto de diseño de 2 vale para ese caso. Con siete niños por lugar equivale a una correlación intraclase de 0.17. Si los vecinos se parecen más en otro tema, o hay más entrevistas en cada punto, hay que calcularlo de nuevo.

## Información sin confirmar
Cuánto se desviaban los resultados por la forma de elegir las casas. Ir a la más cercana y reemplazar a quien no está es práctico, pero ya no es un sorteo. Una revisión posterior advierte que eso puede inflar la cobertura, y el margen de error no lo muestra.

## Fuentes
- [Henderson y Sundaresan, 1982](https://scispace.com/pdf/cluster-sampling-to-assess-immunization-coverage-a-review-of-4t3gxnvqc3.pdf): origen del método, cálculo de los 210 niños y las 60 encuestas
- [Revisión en PLOS Medicine](https://dx.doi.org/10.1371/journal.pmed.1001404): elección de las casas y cobertura inflada
