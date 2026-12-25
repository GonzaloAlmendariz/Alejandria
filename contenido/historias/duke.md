---
titulo: "Las filas corridas de la Universidad de Duke"
anio: 2010
cuando: "2006 a 2012"
lugar: Carolina del Norte, Estados Unidos
capitulos: [43]
fichas: [analisis-reproducible, unir-bases]
linea: 'La lista de genes estaba corrida una fila. Con ella se eligió el tratamiento de pacientes.'
---
En 2006 un equipo de Duke anunció que podía predecir, con los genes de un tumor, qué quimioterapia serviría a cada paciente. Lo publicó una de las revistas más leídas de medicina. En 2007 empezaron tres ensayos que usaban ese método para asignar el tratamiento.

Keith Baggerly y Kevin Coombes, de otro hospital, quisieron usarlo y no lograron repetir los resultados. Dedicaron unas 1500 horas a reconstruir qué se había hecho.

Encontraron errores de oficina. Una lista de 45 genes estaba **corrida una fila**: cada nombre llevaba los datos de su vecino. En otra base, las etiquetas "sensible" y "resistente" estaban al revés. Con el orden correcto, la predicción desaparecía.

Avisaron en 2007. Los ensayos se detuvieron en 2009, y una revisión interna los dejó seguir. Pararon para siempre después de julio de 2010, cuando se supo que el investigador principal había puesto en su hoja de vida una beca que no tuvo. Habían entrado 110 pacientes.

## Idea principal
Una fila corrida no da ningún mensaje de error. Todas las columnas están llenas y los números parecen normales. Ocurre al pegar dos tablas por su posición, y se evita al [[unir-bases|unirlas por una clave]].

Lo descubrieron personas de fuera, con los datos publicados y sin el código. Si el [[analisis-reproducible|código hubiera acompañado al artículo]], habría tomado días.

## Puntos en disputa
Qué parte fue descuido y qué parte, intención. Este relato se limita a los errores que otros comprobaron. Que con el código habría tomado días es una opinión nuestra.

## Fuentes
- [Cronología del caso, en PubMed Central](https://pmc.ncbi.nlm.nih.gov/articles/PMC3474449): los ensayos, los 110 pacientes y las fechas
- [Kristin Sainani, 2011](https://www.gwern.net/doc/statistics/bias/2011-sainani.pdf): la fila corrida, las etiquetas al revés y las 1500 horas
- [Baggerly y Coombes, resumen del artículo](https://arxiv.org/abs/1010.1092): los errores simples y su aviso sobre los pacientes. El artículo completo no abrió.
