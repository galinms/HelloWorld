
// function helloRoman(isEnabled) {
//     if (isEnabled) document.getElementById("face").innerHTML = "<img src=\"images/Roman/handup.png\" width=\"200\" onclick=\"helloRoman(false)\">";
//     else document.getElementById("face").innerHTML = "<img src=\"images/Roman/face.png\" width=\"200\" onclick=\"helloRoman(true)\">";
// }

var mode = 0;

function anim() {
     switch (mode) {
        case 0: {
            romanClick();
            break;
        }
        case 1: {
            document.getElementById("down").innerHTML = "<img src=\"images/snow down.png\" class=\"animas\" height=\"1000\">";
            document.getElementById("snow").innerHTML = "<img src=\"images/snow.png\" class=\"animad\" width=\"1000\">";
            break;
        }
        default:
            break;
     }
}

var count = 0;

function romanClick() {
        if (count % 2 == 0) document.getElementById("face").innerHTML = "<img src=\"images/Roman/handup.png\" width=\"300\">";
        else document.getElementById("face").innerHTML = "<img src=\"images/Roman/face.png\" width=\"300\">";

        count += 1;
        if (count === 10) {
            count = 0;
            mode = 1;
            anim();
            return;
        }
        setTimeout(romanClick, 100);
}