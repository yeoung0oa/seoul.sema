$(document).ready(function(){

  $(".header").hover(function(){
    $(this).find(".sub").stop().slideDown();
  }, function(){
    $(this).find(".sub").stop().slideUp();
  });

  /* util menu */
  $(window).scroll(function(){
    let pos = $(this).scrollTop();

    if(pos>100){
      $("header, .btn-top").addClass("active");
    }else{
      $("header, .btn-top").removeClass("active");
    };
  });

});