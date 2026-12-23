# formula general DiD escalonado
set.seed(2); mx<-0
for(i in 1:1000){v<-runif(3,-5,10);a<-v[1];b<-v[2];c<-v[3];d<-data.frame(u=rep(c("T","L"),each=3),t=rep(1:3,2),y=c(10,11+a,12+b,10,11,12+c),D=c(0,1,1,0,0,1));mx<-max(mx,abs(coef(lm(y~D+u+factor(t),d))["D"]-(a+c-(b-a))/2))}
cat("max error formula",mx,"\n"); f<-function(a,b,c)(a+c-(b-a))/2; cat(f(2,10,2),f(1,4,3),f(2,2,2),"\n")
# ejercicio 4.1 mover 2 y 3
n<-function(y0,y1,i)mean(y1[i])-mean(y0[-i]); cat(n(c(5,4,6,8),c(8,6,7,8),1:2), n(c(2,4,6,8),c(4,6,8,10),1:2),"\n")
cat("elasticidad RD",(1.2/81.6),"  0.243*0.479=",.243*.479, " 1.2/18.4=",1.2/18.4,"\n")
C<-read.csv("ciudad.csv");cat("tramos MDE",2.8*c(.603,2.66,.9925),"\n")
