var mode = 0;

function anim() {
     switch (mode) {
        case 0:
        case 5: {
            romanClick();
            break;
        }
        case 6:
        case 1: {
            snow1();
            break;
        }
        case 2:
        case 7: {
            snow2();
            break;
        }
        case 3: {
            snow3();
            break;
        }
        case 4: {
            document.getElementById("snowman").innerHTML = '<img src="images/snowman.png" width="150">';
            document.getElementById("faceA").innerHTML = '';
            document.getElementById("face").innerHTML = '<img src="images/Roman/face.png" width="300" onclick="anim()">';
            mode = 5;
            break;
        }
        case 8: {
            document.getElementById("faceEat").innerHTML = "";
            document.getElementById("faceA2").innerHTML = '<img src="images/Roman/A.png" width="150">';
            mode += 1;
            setTimeout(anim, 1000);
            break;
        }
        case 9: {
            document.getElementById("tree").innerHTML = '<img src="images/tree.png" width="150">';
            document.getElementById("faceA2").innerHTML = '';
            
            document.getElementById("face2").innerHTML = '<img src="images/Roman/face.png" width="300" onclick="anim()">';
            mode += 1;

            break;
        }
        case 10: {
            romanClick2();
            break;
        }
        case 11: {
            document.getElementById("face2").innerHTML = "<img src=\"images/Roman/face.png\" width=\"300\" onclick=\"anim()\">";
            mode = 10;
            break;
        }
        default: {
            break;
        }
     }
}

var count = 0;

function romanClick() {
        if (count % 2 == 0) document.getElementById("face").innerHTML = "<img src=\"images/Roman/handup.png\" width=\"300\">";
        else document.getElementById("face").innerHTML = "<img src=\"images/Roman/face.png\" width=\"300\">";

        count += 1;
        if (count === 10) {
            count = 0;
            mode += 1;
            anim();
            return;
        }
        setTimeout(romanClick, 100);
}

function romanClick2() {
        if (count % 2 == 0) document.getElementById("face2").innerHTML = "<img src=\"images/Roman/handup.png\" width=\"300\">";
        else document.getElementById("face2").innerHTML = "<img src=\"images/Roman/face.png\" width=\"300\">";

        count += 1;
        if (count === 10) {
            count = 0;
            mode += 1;
            anim();
            return;
        }
        setTimeout(romanClick2, 100);
}

function snow1() {
    document.getElementById("down").innerHTML = "<img src=\"images/snow down.png\" class=\"animas\" height=\"1000\">";
    document.getElementById("snow").innerHTML = "<img src=\"images/snow.png\" class=\"animad\" width=\"1000\">";
    document.getElementById("face").innerHTML = "";
    mode += 1;
    setTimeout(anim, 5000);
}

function snow2() {
    document.getElementById("faceEat").innerHTML = '<div class="eat"><div id="eatC"><img src="images/Roman/eat1.png" width="300"></div></div>';
    document.getElementById("snow").innerHTML = "";
    document.getElementById("snowS").innerHTML = "<img src=\"images/snow.png\" class=\"eat\" width=\"1000\">";
    romaneEat();
    mode += 1;
    setTimeout(anim, 5000);
}
function snow3() {
    document.getElementById("faceEat").innerHTML = "";
    document.getElementById("faceA").innerHTML = '<img src="images/Roman/A.png" width="150">';
    mode += 1;
    setTimeout(anim, 1000);
}

function romaneEat() {

    if (count % 2 === 0) document.getElementById("eatC").innerHTML = '<img src="images/Roman/eat1.png" width="300">';
    else document.getElementById("eatC").innerHTML = '<img src="images/Roman/eat2.png" width="300">';

    count += 1;
    if (count === 25) {
        count = 0;
        return;
    }
    setTimeout(romaneEat, 200);
}