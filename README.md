# Ex.06 Design of a Standard Calculator
## Date:13/12/2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
Bavana A(26018921)
calculator.html
<html>
<head>
    <title>My Calculator</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <input type="text" id="screen" disabled>
        <br><br>
        <button onclick="show('7')">7</button>
        <button onclick="show('8')">8</button>
        <button onclick="show('9')">9</button>
        <button onclick="show('/')">/</button>
        <br><br>
        <button onclick="show('4')">4</button>
        <button onclick="show('5')">5</button>
        <button onclick="show('6')">6</button>
        <button onclick="show('*')">*</button>
        <br><br>
        <button onclick="show('1')">1</button>
        <button onclick="show('2')">2</button>
        <button onclick="show('3')">3</button>
        <button onclick="show('-')">-</button>
        <br><br>
        <button onclick="clearScreen()">AC</button>
        <button onclick="show('0')">0</button>
        <button onclick="answer()">=</button>
        <button onclick="show('+')">+</button>
    </div>
    <script src="calculator.js"></script>
</body>
</html>
style.css
body {
    background-color:grey ;
    text-align: center;
    font-family: Arial;
    margin-top: 100px;
}
.container {
    background-color:lightgray;
    width: 250px;
    padding: 20px;
    margin: auto;
    border-radius: 10px;
}
#screen {
    width: 220px;
    height: 35px;
    font-size: 20px;
    text-align: right;
}
button {
    width: 45px;
    height: 40px;
    font-size: 18px;
    border-radius: 5px;
    background-color: pink;
    border-color:black;
}
button:hover {
    background-color:red;
}
calculator.js
function show(val)
{
    document.getElementById("screen").value += val;
}

function clearScreen()
{
    document.getElementById("screen").value = "";
}
function answer()
{
    var x = document.getElementById("screen").value;
    document.getElementById("screen").value = eval(x);
}
```

## OUTPUT:
![alt text](<Screenshot (138).png>)
![alt text](<Screenshot (139).png>)


## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
