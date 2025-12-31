$(document).ready(function(){
/* 메인 비주얼___________________________________________ */
  let $img = $(".change-img ul li"),
      $text = $(".change-img ul li .des"),
      $lbtn = $(".side_btn .left-btn"),
      $rbtn = $(".side_btn .right-btn"),
      oldImg=0,
      newImg=0,
      oldText=0,
      newText=0,
      count = $img.length;

  function changeImg(newImg){
    if(oldImg != newImg){
      $img.eq(oldImg).removeClass("img-visible");
      $img.eq(newImg).addClass("img-visible");
    };
    oldImg = newImg;
  };

  function changeText(newText){
    if(oldText != newText){
      $text.eq(oldText).removeClass("text-visible");
      $text.eq(newText).addClass("text-visible");
    };
    oldText = newText;
  };

  function autoImg(){
    newImg++;
    if(newImg>count-1){ 
      newImg=0;
    }
    changeImg(newImg);
  }; 
  function autoText(){
    newText++;
    if(newText>count-1){ 
      newText=0;
    }
    changeText(newText);
  };
  timerImg = setInterval(autoImg, 4500); 
  timerText = setInterval(autoText, 4500);

  $lbtn.click(function(){
    newImg--;
    if(newImg<0){ 
      newImg=count-1;
    }
    changeImg(newImg);

    newText--;
    if(newText<0){ 
      newText=count-1;
    }
    changeText(newText);
  });
  $rbtn.click(function(){
    newImg++;
    if(newImg>count-1){ 
      newImg=0;
    }
    changeImg(newImg);

    newText++;
    if(newText>count-1){ 
      newText=0;
    }
    changeText(newText);
  });

/* section1___________________________________________ */
let bannerWidth = $('.program-img .card').width()

$(".program-img .card:last-child").prependTo(".program-img");
$(".program-img").css({"left":-bannerWidth+"px"});

function bannerAuto(){
  $(".program-img").stop().animate({left:"-="+bannerWidth+"px"},500,function(){
    $(".program-img .card:first-child").appendTo(".program-img");
    $(this).css({left:-bannerWidth+"px"});
  });
};
bannerTimer = setInterval(bannerAuto,3500);

  $(".program-banner").hover(function(){
    clearInterval(bannerTimer);
  },function(){
    bannerTimer = setInterval(bannerAuto,3500);
  });

/* 좌우버튼 */

  $(".arrow .ban-left").click(function(){
    $(".program-img").stop().animate({left:"+="+bannerWidth+"px"},500,function(){
      $(".program-img .card:last-child").prependTo(".program-img");
      $(this).css({left:-bannerWidth+"px"});
    });
  });

    $(".arrow .ban-right").click(function(){
    $(".program-img").stop().animate({left:"-="+bannerWidth+"px"},500,function(){
      $(".program-img .card:first-child").appendTo(".program-img");
      $(this).css({left:-bannerWidth+"px"});
    });
  });

/* 멈춤버튼 */

  let isPaused = false;

  $(".ban-pause").click(function(){
    if(!isPaused){
      clearInterval(bannerTimer);
      isPaused = true;
      $(this).html('<i class="fa-solid fa-forward-step"></i>');
    }else{
      bannerTimer=setInterval(bannerAuto,4000);
      isPaused = false;
      $(this).html('<i class="fa-solid fa-pause"></i>');
    }
  });

  /* section2___________________________________________ */

  $(".tab li").click(function(){
    $(this).addClass("active").siblings().removeClass("active");

    let result = $(this).attr("data-alt");
    $(".tab-contents div").removeClass("active");
    $("#"+result).addClass("active").hide().fadeIn();
  });




  
});