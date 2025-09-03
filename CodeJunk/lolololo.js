function f(x, y){

  if (x < y)

     return x;

  else

     return y;

}

r = f(8, f(5, 7));

console.log(r);