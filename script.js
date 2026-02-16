window.onload = function () {
    var seconds = 0;
    var milliseconds = 0;
    var appendMilliseconds = document.getElementById("milliseconds");
        var appendSeconds = document.getElementById("seconds");
            var buttonStart = document.getElementById("start");
                var buttonStop = document.getElementById("stop");
                    var buttonReset = document.getElementById("reset");
    var interval;
    buttonStart.onclick = function(){
        clearInterval(interval);
        Interval = setInterval(startTimer, 10);

    }

        buttonStop.onclick = function(){
        clearInterval(Interval);

        
    }
        buttonReset.onclick = function(){
        clearInterval(Interval);
        seconds = "00";
        milliseconds = "00";
        appendSeconds.innerHTML = seconds;
        appendMilliseconds.innerHTML = milliseconds;
        
    }
    function startTimer(){
        milliseconds++;

        if(milliseconds <= 9){
            appendMilliseconds.innerHTML = "0" + milliseconds;
        }
                if(milliseconds > 9){
            appendMilliseconds.innerHTML = milliseconds;
        }
        if(milliseconds > 99){
            seconds++;
            appendSeconds.innerHTML = seconds;
            milliseconds = 0;
            appendMilliseconds.innerHTML = "0" + 0;

        }
             if(seconds > 9){
            appendSeconds.innerHTML = seconds;
        }
    }
}