
$(document).ready(function(){
    $('.sec-1 #btn-calc').on('click', function(){

        $('#calc-Modal').fadeIn();
        
    });
        // إغلاق المودال عند الضغط على X
    $('.close').on('click', function(){
        $('#calc-Modal').fadeOut();
    });

    // إغلاق المودال عند الضغط خارج المحتوى
    $(window).on('click', function(e){
        if($(e.target).is('#calc-Modal')){
            $('#calc-Modal').fadeOut();
        }
    });



    document.getElementById("calcBtn").onclick = function () {
      let birth = document.getElementById("birthDate").value;
      
      if (!birth) {
      let error = document.getElementById("errorMsg");
      error.textContent = "Please Enter Your BirthDate !!!";
      error.style.display = "block";
      return;
      }
      document.getElementById("errorMsg").style.display = "none";


      let birthDate = new Date(birth);
      let now = new Date();

      if (birthDate > now) {
        let error = document.getElementById("errorMsg");
        error.textContent = " The date of birth cannot be in the future !!!";
        error.style.display = "block";
        return;
      }
      
      if (now.getDate()===birthDate.getDate()  &&  now.getMonth()===birthDate.getMonth() ) {
        let birthMsg = document.getElementById("birthday");
        $("#birthday").slideDown(3000);
        $("#birthday").css('opacity','1');
        $("#birthday").delay(2000).slideUp(3000);
        
         
      }

      
      let diff = now - birthDate;// time in ms 

      let years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
      let months = Math.floor (years* 12);
      let days = Math.floor(diff / (1000 * 60 * 60 * 24));
      let hours = Math.floor(diff / (1000 * 60 * 60));
      let minites = Math.floor(diff / (1000 * 60 ));
      let seconds = Math.floor(diff / 1000);
      
      document.getElementById("years").textContent = years;
      document.getElementById("days").textContent = days;
      document.getElementById("monthes").textContent = months;
      document.getElementById("hours").textContent = hours;
      document.getElementById("minites").textContent = minites;
      document.getElementById("seconds").textContent = seconds;

      document.getElementById("resultBox").classList.remove("hidden");
    };

})