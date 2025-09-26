setInterval(() => {
    let DateE = new Date();
    let hours = DateE.getHours();
    let moments = DateE.getMinutes();
    let seconds = DateE.getSeconds();
    document.getElementById("hours").innerHTML = hours < 10 ? "0" + hours : hours;
    document.getElementById("men").innerHTML = moments < 10 ? "0" + moments : moments;
    document.getElementById("sec").innerHTML = seconds < 10 ? "0" + seconds : seconds;
}, 1000);

