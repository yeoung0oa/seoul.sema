$(document).ready(function(){

  let colbannerWidth = $('.col-img .col-card').width()

  $(".col-img .col-card:last-child").prependTo(".col-img");
  $(".col-img").css({"left":-colbannerWidth+"px"});

  function bannerAuto(){
    $(".col-img").stop().animate({left:"-="+colbannerWidth+"px"},500,function(){
      $(".col-img .col-card:first-child").appendTo(".col-img");
      $(this).css({left:-colbannerWidth+"px"});
    });
  };
  colbannerTimer = setInterval(bannerAuto,3000);

  $(".col-banner").hover(function(){
    clearInterval(colbannerTimer);
  },function(){
    colbannerTimer = setInterval(bannerAuto,3000);
  });

/* 좌우버튼 */

  $(".col-arrow .ban-left").click(function(){
    $(".col-img").stop().animate({left:"+="+colbannerWidth+"px"},500,function(){
      $(".col-img .col-card:last-child").prependTo(".col-img");
      $(this).css({left:-colbannerWidth+"px"});
    });
  });

    $(".col-arrow .ban-right").click(function(){
    $(".col-img").stop().animate({left:"-="+colbannerWidth+"px"},500,function(){
      $(".col-img .col-card:first-child").appendTo(".col-img");
      $(this).css({left:-colbannerWidth+"px"});
    });
  });

/* 멈춤버튼 */

  let colisPaused = false;

  $(".ban-pause").click(function(){
    if(!colisPaused){
      clearInterval(colbannerTimer);
      colisPaused = true;
      $(this).html('<i class="fa-solid fa-forward-step"></i>');
    }else{
      colbannerTimer=setInterval(bannerAuto,4000);
      colisPaused = false;
      $(this).html('<i class="fa-solid fa-pause"></i>');
    }
  });
});