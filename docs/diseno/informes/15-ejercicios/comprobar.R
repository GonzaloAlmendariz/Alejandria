# Vuelve a calcular cada variante por un camino distinto al de banco.mjs.
suppressPackageStartupMessages({library(jsonlite); library(survey)})
J <- fromJSON("variantes.json", simplifyVector = FALSE); V <- J$variantes; X <- J$extra
u <- unlist
via <- list(
 "c01-esperanza-01" = function(p) { m <- combn(u(p$casas), 2, mean); sqrt(mean((m - mean(m))^2)) },
 "c01-n1-02" = function(p) { x <- u(p$x); q <- sum((x - mean(x))^2)
   stopifnot(mean(x) == round(mean(x)), abs(sum(x - mean(x))) < 1e-9, abs(q/3 - var(x)) > .1); var(x) },
 "c01-ee-03" = function(p) { N <- p$N; n <- p$n; y <- as.numeric(scale(seq_len(N))) * p$S + 50
   a <- n/N; b <- n*(n-1)/(N*(N-1)); sqrt((a*(1-a)*sum(y^2) + (b - a^2)*(sum(y)^2 - sum(y^2))) / n^2) },
 "c03-cuadro-08" = function(p) { d <- data.frame(conf = rep(c("si","si","no","no"), c(p$a,p$b,p$c,p$d)), eco = rep(c("mej","no","mej","no"), c(p$a,p$b,p$c,p$d)))
   100 * prop.table(table(d$conf, d$eco), 2)["si","mej"] },
 "c03-bayes-09" = function(p) { H <- 1e5; cu <- rep(c(TRUE,FALSE), c(H*p$p/100, H*(1-p$p/100)))
   pasa <- logical(H); pasa[which(cu)[seq_len(round(sum(cu)*p$s/100))]] <- TRUE; pasa[which(!cu)[seq_len(round(sum(!cu)*p$q/100))]] <- TRUE
   100 * mean(cu[pasa]) },
 "c03-muestra-10" = function(p) { poder <- function(n) pnorm(p$d/(p$s*sqrt(2/n)) - qnorm(.975)); n <- 2; while (poder(n) < .8) n <- n + 1
   t <- ceiling(power.t.test(delta = p$d, sd = p$s, power = .8)$n); stopifnot(t - n >= 0, t - n <= 2, t - n <= p$tolerancia); n },
 "c02-pesos-11" = function(p) { d <- data.frame(z = rep(c("u","r"), each = 100), N = rep(c(p$U, 1e4-p$U), each = 100), y = c(rep(1:0, c(p$pu,100-p$pu)), rep(1:0, c(p$pr,100-p$pr))))
   100 * as.numeric(coef(svymean(~y, svydesign(~1, strata = ~z, fpc = ~N, data = d)))) },
 "c02-deff-12" = function(p) { a <- rep(seq_len(p$k), each = p$m); S <- outer(a, a, "==") * p$rho; diag(S) <- 1; 1 / (sum(S)/length(a)^2) },
 "c04-sesgo-14" = function(p) { y0 <- c(u(p$alto), u(p$bajo)); y1 <- y0 + p$e; D <- c(1,1,1,0,0,0)
   dif <- function(D) mean(y1[D==1]) - mean(y0[D==0]); todas <- combn(6, 3, function(i) dif(replace(numeric(6), i, 1)))
   stopifnot(length(todas) == 20, abs(mean(todas) - p$e) < 1e-9); dif(D) - mean((y1-y0)[D==1]) },
 "c05-area-16" = function(p) { l <- sqrt(p$A); M <- cbind(u(p$i), u(p$j)); q <- M %*% rbind(c(0,l,l,0), c(0,0,l,l)); s <- c(2:4,1)
   abs(sum(q[1,]*q[2,s] - q[1,s]*q[2,])) / 2 },
 "c06-proy-17" = function(p) { x <- u(p$xy[[1]]); y <- u(p$xy[[2]]); m <- lm(y ~ 0 + x); stopifnot(abs(sum(resid(m)*x)) < 1e-9); unname(coef(m)) },
 "c07-minimo-18" = function(p) { x <- u(p$x); optimize(function(c) sum((x-c)^2), range(x), tol = 1e-9)$minimum },
 "c08-omitida-19" = function(p) { z <- expand.grid(e = 0:4, k = c(-1,1)); z$ciudad <- .5 + p$d*(z$e - 2) + .1*z$k; z$y <- 20 + p$b*z$e + p$g*z$ciudad
   stopifnot(abs(coef(lm(y ~ e + ciudad, z))["e"] - p$b) < 1e-8, abs(coef(lm(ciudad ~ e, z))["e"] - p$d) < 1e-8); unname(coef(lm(y ~ e, z))["e"]) },
 "c09-did-20" = function(p) { d <- data.frame(y = c(p$t0,p$t1,p$c0,p$c1), pr = c(1,1,0,0), a = c(0,1,0,1)); unname(coef(lm(y ~ pr*a, d))["pr:a"]) })
fallas <- 0; tabla <- list()
for (v in V) if (!is.null(v$respuesta)) { p <- v$p; p$tolerancia <- v$tol; ok <- tryCatch({ z <- via[[v$id]](p); abs(z - v$respuesta) < 1e-3 && abs(z - v$mostrada) <= v$tol }, error = function(e) { message(v$id, ": ", conditionMessage(e)); FALSE })
  if (!isTRUE(ok)) { fallas <- fallas + 1; cat("FALLA", v$id, toJSON(v$p, auto_unbox = TRUE), v$respuesta, "\n") }; tabla[[v$id]] <- c(tabla[[v$id]], isTRUE(ok)) }
cat("== Ejercicios con números que cambian\n"); for (k in names(tabla)) cat(sprintf("%-18s %d de %d\n", k, sum(tabla[[k]]), length(tabla[[k]]))); cat("Fallas:", fallas, "de", length(u(tabla)), "\n")

cat("\n== c01-ic-04 (34 %, 31 a 37)\n"); set.seed(1); P <- .34; n <- 958; ee <- sqrt(P*(1-P)/n)
cat("intervalo:", round(100*(P + c(-1.96,1.96)*ee), 1), "\n"); ph <- rbinom(2e5, n, P)/n; e <- sqrt(ph*(1-ph)/n)
cat("cobertura del método:", round(mean(abs(ph-P) <= 1.96*e), 3), "\n"); ph2 <- rbinom(2e5, n, P)/n
cat("réplicas dentro de un intervalo dado:", round(mean(abs(ph2-ph) <= 1.96*e), 3), " teoría:", round(2*pnorm(1.96/sqrt(2))-1, 3), "\n")
cat("ancho con 4n / ancho con n:", sqrt(1/4), "  valor p si la real es 40 %:", signif(binom.test(round(P*n), n, .40)$p.value, 2), "\n")

cat("\n== c01-tamano-05\n"); for (N in c(1e5, 25e6)) { k <- 0:1200; w <- dhyper(k, N/2, N/2, 1200); cat(N, "EE exacto en puntos:", round(100*sqrt(sum(w*(k/1200)^2) - sum(w*k/1200)^2), 3), "\n") }

cat("\n== c01-codigo-06\n"); q <- X[["c01-codigo-06"]]
prueba <- function(cod) { e <- new.env(); eval(parse(text = cod), e); sapply(q$pruebas, function(t) isTRUE(abs(eval(parse(text = t$llama), e) - t$da) < 1e-6)) }
cat("solución pasa:", all(prueba(q$codigo)), "\n"); for (m in q$malas) cat(sprintf("%-20s falla %d de 4\n", m$id, sum(!prueba(m$codigo))))

cat("\n== c01-boot-07\n"); q <- X[["c01-boot-07"]]; x1 <- c(12,15,9,22,18,14,30,11,16,19); L <- gsub("2000", "150", u(q$lineas))
perm <- function(v) if (length(v) < 2) list(v) else do.call(c, lapply(seq_along(v), function(i) lapply(perm(v[-i]), function(s) c(v[i], s))))
corre <- function(s, x) { e <- new.env(parent = globalenv()); e$x <- x; tryCatch({ r <- NULL; for (i in s) r <- eval(i, e); if (is.numeric(r) && length(r) == 1) r else NA }, error = function(e) NA) }
lee <- function(l) tryCatch(parse(text = l), error = function(e) NULL); cerca <- function(z, x) !is.na(z) && abs(z / (sd(x)*sqrt(.9/10)) - 1) < .2
R <- perm(1:7); A <- lapply(R, function(o) lee(L[o])); hay <- which(!sapply(A, is.null)); set.seed(3)
g1 <- hay[sapply(hay, function(i) cerca(suppressWarnings(corre(A[[i]], x1)), x1))]                                      # un solo juego de datos
g2 <- g1[sapply(g1, function(i) all(sapply(c(100, 1000), function(k) cerca(corre(A[[i]], x1 + k), x1))))]               # datos corridos: la dispersión no debe cambiar
g3 <- g2[sapply(g2, function(i) { set.seed(1); a <- corre(A[[i]], x1); set.seed(2); identical(a, corre(A[[i]], x1)) })] # mismo resultado siempre
cat("órdenes:", length(R), "| se pueden leer:", length(hay), "| pasan con un juego de datos:", length(g1), "| con tres:", length(g2), "| y se repiten igual:", length(g3), "\n")
for (i in g2) cat("  ", R[[i]], if (i %in% g3) "" else "(la semilla llega tarde)", "\n"); L2 <- L; L2[4] <- q$sobra; cat("con la línea que sobra, sd =", signif(corre(lee(L2), x1), 2), "\n")
stopifnot(length(g3) == 2)

cat("\n== c02-salida-13\n"); set.seed(20); d <- data.frame(manzana = rep(1:30, each = 20)); d$gasto <- round(24 + rnorm(30, 0, 3)[d$manzana] + rnorm(600, 0, 6), 1)
d$w <- 1; s1 <- svymean(~gasto, svydesign(~1, weights = ~w, data = d)); s2 <- svymean(~gasto, svydesign(~manzana, weights = ~w, data = d), deff = "replace")
sal <- c("> svymean(~gasto, simple)", capture.output(s1), "", "> svymean(~gasto, por_manzanas, deff = \"replace\")", capture.output(s2)); cat(sal, sep = "\n")
m <- unname(coef(s1)); e1 <- as.numeric(SE(s1)); e2 <- as.numeric(SE(s2)); D <- as.numeric(deff(s2)); g <- qt(.975, 29)
cta <- sprintf("El error estándar pasa de %.2f a %.2f soles: %.1f veces más. El efecto de diseño es %.1f, así que tus 600 entrevistas valen lo que unas %.0f por sorteo simple.", e1, e2, e2/e1, D, 600/D)
cat(cta, "\n"); stopifnot(abs((e2/e1)^2 - D) < .02); writeLines(toJSON(list(salida = paste(sal, collapse = "\n"), cuenta = cta), auto_unbox = TRUE), "salida.json")

cat("\n== c04-antes-15\n"); set.seed(5); pv <- replicate(5000, { a <- rnorm(80, 52, 12); b <- a + rnorm(80, 9, 10); t.test(b, a, paired = TRUE)$p.value }); cat("taller sin efecto; p < 0.001 en", mean(pv < .001), "de las simulaciones\n")

cat("\n== c10-metodo-21 (efecto verdadero: 2)\n"); set.seed(9); n <- 4000; res <- function(f) round(rowMeans(replicate(300, f())), 2)
rd <- function() { s <- runif(n, 30, 90); D <- s >= 60; y <- .1*s + 2*D + rnorm(n); k <- abs(s-60) < 10; c(directa = mean(y[D])-mean(y[!D]), clave = unname(coef(lm(y ~ D*I(s-60), subset = k))["DTRUE"])) }
iv <- function() { gana <- rbinom(n,1,.5); mot <- rnorm(n); D <- gana*(mot > 0); y <- mot + 2*D + rnorm(n); c(directa = mean(y[D==1])-mean(y[D==0]), clave = (mean(y[gana==1])-mean(y[gana==0]))/(mean(D[gana==1])-mean(D[gana==0]))) }
dd <- function() { g <- rep(0:1, n/2); y0 <- 3*g + rnorm(n); y1 <- 3*g + 1.5 + 2*g + rnorm(n); c(directa = mean(y1[g==1])-mean(y1[g==0]), antes_despues = mean((y1-y0)[g==1]), clave = mean((y1-y0)[g==1])-mean((y1-y0)[g==0])) }
ma <- function() { ed <- sample(1:5, n, TRUE); di <- sample(1:4, n, TRUE); D <- rbinom(n, 1, plogis(-2 + .5*ed + .2*di)); y <- ed + .5*di + 2*D + rnorm(n); cel <- interaction(ed, di)
  a <- tapply(seq_len(n), cel, function(i) c(sum(D[i]), mean(y[i][D[i]==1]) - mean(y[i][D[i]==0]))); a <- do.call(rbind, a); a <- a[is.finite(a[,2]),]; c(directa = mean(y[D==1])-mean(y[D==0]), clave = sum(a[,1]*a[,2])/sum(a[,1])) }
for (k in c("rd","iv","dd","ma")) { cat(k, ": "); z <- res(get(k)); cat(paste(names(z), z), sep = " | "); cat("\n") }

cat("\n== Los nueve ejercicios del plan\n"); eq <- function(a, b, t) stopifnot(abs(a-b) < t); h <- c(2,4,6,8)
eq(combn(h,2,mean), c(3,4,5,5,6,7), 1e-9); eq(sort(combn(c(2,4,6,12),2,mean)), c(3,4,5,7,8,9), 1e-9); mm <- combn(h,2,mean); eq(mean((mm-5)^2), 1.67, .005); eq(sqrt(5/3), 1.29, .005)
eq(.5*var(h)/2, 1.67, .005); eq(combn(h,2,var), c(2,8,18,2,8,2), 1e-9); eq(mean(combn(h,2,var)), var(h), 1e-9); eq(sqrt((1-100/900)*100/100), .94, .005); eq(sqrt((1-400/900)*100/400), .37, .005)
eq(22 + c(-1,1)*1.96*.94, c(20.2,23.8), .06); eq(100*1.96*sqrt(.25/600), 4, .005); cat("los nueve coinciden\n")
if (fallas) quit(status = 1)
