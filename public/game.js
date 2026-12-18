let myGlobalX = 0;
let myClock;

function myHitOther(m1, m2) {
    let m1ID = document.getElementById(m1);
    let m2ID = document.getElementById(m2);

    let l1 = parseInt(m1ID.style.left);
    let r1 = l1 + parseInt(m1ID.style.width);
    let t1 = parseInt(m1ID.style.top);
    let b1 = t1 + parseInt(m1ID.style.height);
    let l2 = parseInt(m2ID.style.left);
    let r2 = l2 + parseInt(m2ID.style.width);
    let t2 = parseInt(m2ID.style.top);
    let b2 = t2 + parseInt(m2ID.style.height);
    if (r1 >= l2 && b1 >= t2 && l1 <= r2 && t1 <= b2) {
        return true;
    }
}

function hitCheck(obj1, obj2, obj1PosX, obj1PosY) {
    // testing
    if (!obj2) {
        console.error("winCondition undefined");
        return;
    }

    if (!Array.isArray(obj2)) {
        obj2 = [obj2];
    }
    for (let i = 0; i < obj2.length; i++) {
        let obj2t = typeof obj2[i] === "string" ? obj2[i] : obj2[i].id; // ternary operator ? = true, : = false. if value is null return :
        if (myHitOther(obj1.id, obj2t)) {
            obj1.style.left = obj1PosX + "px";
            obj1.style.top = obj1PosY + "px";
            return;
        }
    }
}

function hitCheckWin(obj1, obj2, obj1PosX, obj1PosY) {
    if (!obj2) {
        console.error("Obstacle condition undefined");
        return;
    }

    if (!Array.isArray(obj2)) {
        obj2 = [obj2];
    }

    for (let i = 0; i < obj2.length; i++) {
        let obj2t = typeof obj2[i] === "string" ? obj2[i] : obj2[i].id;
        if (myHitOther(obj1.id, obj2t)) {
            alert("You Win, now go to the next level");
            obj1.style.left = obj1PosX + "px";
            obj1.style.top = obj1PosY + "px";
            // location = "https://www.google.ca";
            return;
        }
    }
}

function checkBounds(obj1) {
    const container = document.querySelector(".container");

    // object variables
    let x = parseFloat(obj1.style.left);
    let y = parseFloat(obj1.style.top);

    let maxX = container.clientWidth - obj1.offsetWidth;
    let maxY = container.clientHeight - obj1.offsetHeight;

    // object remains in container retaining original position
    if (x < 0) {
        obj1.style.left = "0px";
        return true;
    }
    if (x > maxX) {
        obj1.style.left = maxX + "px";
        return true;
    }
    if (y < 0) {
        obj1.style.top = "0px";
        return true;
    }
    if (y > maxY) {
        obj1.style.top = maxY + "px";
        return true;
    }
}

// change depending on level. this should be pretty general.
document.onkeydown = function (e) {
    e = e || window.event;
    if (e.key === "W" || e.key === "w") {
        movePlayer(0, -10);
        player.style.transform = "rotate(-90deg)";
    }
    if (e.key === "S" || e.key === "s") {
        movePlayer(0, 10);
        player.style.transform = "rotate(90deg)";
    }
    if (e.key === "D" || e.key === "d") {
        movePlayer(10, 0);
        player.style.transform = "rotate(0deg)";
    }
    if (e.key === "A" || e.key === "a") {
        movePlayer(-10, 0);
        player.style.transform = "rotate(180deg)";
    }
};

console.log("obstacles =", obstacles);
console.log("winCondition =", winCondition);
console.log("player =", player);

function movePlayer(x, y) {
    let pTopParse = parseInt(player.style.top);
    let pLeftParse = parseInt(player.style.left);

    player.style.top = pTopParse + y + "px";
    player.style.left = pLeftParse + x + "px";

    // current order is:
    // bounds > win condition > obstacle collision
    checkBounds(player);
    hitCheckWin(player, winCondition, 50, 190);
    hitCheck(player, obstacles, 50, 190);
}
