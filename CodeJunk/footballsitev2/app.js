var nullX = [""];
let nullxJoin = nullX.join("");

var arizonaCardinals = [["Kyler Murray ","#1 "],
["hi"]]
let arizonaCardinalsJoin = arizonaCardinals.join("");

var atlantaFalcons = ["Taylor Heinicke ", "#4 "]
let atlantaFalconsJoin = atlantaFalcons.join("");

var baltimoreRavens = ["Lamar Jackson ", "#8"]
let baltimoreRavensJoin = baltimoreRavens.join("");

var buffaloBills = ["Josh Allen ", "#15"]
let buffaloBillsJoin = buffaloBills.join("");

var carolinaPanthers = ["CJ Stroud ", "#8 "]
let carolinaPanthersJoin = carolinaPanthers.join("");

var chicagoBears = ["Justin Fields ", "#1 "]
let chicagoBearsJoin = chicagoBears.join("");

var cincinnatiBengals = ["Joe Burrow ", "#9"];
let cincinnatiBengalsJoin = cincinnatiBengals.join("");

var clevelandBrowns = ["Deshaun Watson ", "#4"];
let clevelandBrownsJoin = clevelandBrowns.join("");

var dallasCowboys = ["Dak Prescott ", "#4"];
let dallasCowboysJoin = dallasCowboys.join("");

var denverBroncos = ["Russel Wilson ", "#3"];
let denverBroncosJoin = denverBroncos.join("");

var detroitLions = ["Jared Goff ", "#16"];
let detroitLionsJoin = detroitLions.join("");

var greenBayPackers = ["Jordan Love ", "#10"];
let greenBayPackersJoin = greenBayPackers.join("");

var houstonTexans = ["Davis Mills ", "#10"];
let houstonTexansJoin = houstonTexans.join("");

var indianapolisColts = ["Baker Mayfield ", "#9"];
let indianapolisColtsJoin = indianapolisColts.join("");

var jacksonvilleJaguars = ["Trevor Lawrence ", "#16"];
let jacksonvilleJaguarsJoin = jacksonvilleJaguars.join("");

var kansasCityCheifs = ["Patrick Mahomes ", "#15 "]
let kansasCityCheifsJoin = kansasCityCheifs.join("");


var arr = [
  [1, 2],
  [3, 4],
  [5, 6]
];

outputText = document.getElementById('here');
outputText.value = arr.map(inner => inner.join(' ')).join('\n');



const selectElement = document.getElementById("teams");

selectElement.addEventListener("change", (event) => {
  const selectedOptionValue = event.target.value;
  
  switch (selectedOptionValue) {
    case "Null":
      funcNull();
      break;
    case "Arizona":
      funcArizona();
      break;
    case "Atlanta":
      funcAtlanta();
      break;
    case "Baltimore":
      funcBaltimore();
      break;
    case "Buffalo":
      funcBuffalo();
      break;
    case "Carolina":
      funcCarolina();
      break;
    case "Chicago":
        funcChicago();
        break;
    case "Cincinnati":
      funcCincinnati();
      break;
    case "Cleveland":
      funcCleveland();
      break;
    case "Dallas":
      funcDallas();
      break;
    case "Denver":
      funcDenver();
      break;
    case "Detroit":
      funcDetroit();
      break;
    case "GreenBay":
        funcGreenBay();
        break;   
     case "Houston":
      funcHouston();
      break;
    case "Indianapolis":
      funcIndianapolis();
      break;
    case "Jacksonville":
      funcJacksonville();
      break;
    case "KansasCity":
        funcKansasCity();
        break;     
  }
});

function funcNull() {
     document.getElementById("here").innerHTML = arr;
}

function funcArizona() {
    document.getElementById("here").innerHTML = arizonaCardinalsJoin;
}

function funcAtlanta() { 
    document.getElementById("here").innerHTML = atlantaFalconsJoin;
}

function funcBaltimore() {
  document.getElementById("here").innerHTML = baltimoreRavensJoin;
}

function funcBuffalo() { 
  document.getElementById("here").innerHTML = buffaloBillsJoin;
}

function funcCarolina() {  
    document.getElementById("here").innerHTML = carolinaPanthersJoin;
}

function funcChicago() {  
    document.getElementById("here").innerHTML = chicagoBearsJoin;
}

function funcCincinnati() {  
  document.getElementById("here").innerHTML = cincinnatiBengalsJoin;
}

function funcCleveland() {  
  document.getElementById("here").innerHTML = clevelandBrownsJoin;
}

function funcDallas() {  
  document.getElementById("here").innerHTML = dallasCowboysJoin;
}

function funcDenver() {  
  document.getElementById("here").innerHTML = denverBroncosJoin;
}

function funcDetroit() {  
  document.getElementById("here").innerHTML = detroitLionsJoin;
}

function funcGreenBay() {  
  document.getElementById("here").innerHTML = greenBayPackersJoin;
}

function funcHouston() {
  document.getElementById("here").innerHTML = houstonTexansJoin;
}

function funcIndianapolis() {
  document.getElementById("here").innerHTML = indianapolisColtsJoin;
}

function funcJacksonville() {
  document.getElementById("here").innerHTML = jacksonvilleJaguarsJoin;
}

function funcKansasCity() {
  document.getElementById("here").innerHTML = kansasCityCheifsJoin;
}


/*
Arizona Cardinals
Atlanta Falcons
Baltimore Ravens
Buffalo Bills
Carolina Panthers
Chicago Bears
Cincinnati Bengals
Cleveland Browns       
Dallas Cowboys
Denver Broncos
Detroit Lions
Green Bay Packers

Houston Texans
Indianapolis Colts
Jacksonville Jaguars
Kansas City Cheifs

Las Vegas Raiders
Los Angeles Chargers
Los Angeles Rams
Miami Dolphins
Minnesota Vikings
New England Patriots
New Orleans Saints
New York Giants
New York Jets
Philadelphia Eagles
Pittsburgh Steelers
San Francisco 49ers
Seattle Seahawks
Tampa Bay Buccaneers
Tennessee Titans
Washington Commanders


var arizonaCardinals = ["Kyler Murray ","#1 "]
let arizonaCardinalsJoin = arizonaCardinals.join("");


  switch (selectedOptionValue) {
    case "Arizona":
      funcArizona();
      break;
  }
});


function funcArizona() {
    document.getElementById("here").innerHTML = arizonaCardinalsJoin;
}

*/

