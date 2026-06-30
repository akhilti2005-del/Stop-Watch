const startstop=document.querySelector('#start-stop');
const reset_btn=document.querySelector('#reset')


// variable for timer 

second=0;
minute=0;
hour=0;

// for leading Zeroes

leading_second=0;
leading_minute=0;
leading_hour=0;

//variable timeinterval & timestatus

let time_interval=null;
let time_status="Stopped";


function stopwatch() {
    second++;

    if (second === 60) {
        second = 0;
        minute++;

        if (minute === 60) {
            minute = 0;
            hour++;
        }
    }

    leading_second = second < 10 ? "0" + second : second;
    leading_minute = minute < 10 ? "0" + minute : minute;
    leading_hour = hour < 10 ? "0" + hour : hour;

    document.getElementById("timer").innerText =
        leading_hour + ":" + leading_minute + ":" + leading_second;
}



//creating stop and reset button


startstop.addEventListener('click',function(){
      if(time_status==="Stopped"){
        time_interval=window.setInterval(stopwatch,1000);
        time_status="started";
        startstop.innerHTML='<i class="fa-solid fa-pause" id="pause"></i>';
        
      }
      else{window.clearInterval(time_interval);
        startstop.innerHTML='<i class="fa-solid fa-play" id="play"></i>';
        
        
        time_status="Stopped";
        
      }

})


reset_btn.addEventListener('click',function(){
    second=0;
    minute=0;
    hour=0;


    document.getElementById("timer").innerText="00:00:00";


    clearInterval(time_interval)
    
    time_status="stopped";
    startstop.innerHTML='<i class="fa-solid fa-play" id="play"></i>';

})


