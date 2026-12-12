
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
