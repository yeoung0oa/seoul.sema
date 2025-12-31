$(document).ready(function(){

/* 탭메뉴 */
  $(".ques-btn li").click(function(){
    $(this).addClass("active").siblings().removeClass("active");

    let result = $(this).attr("data-alt");
    $(".ques-box > div").removeClass("active");
    $("#"+result).addClass("active").hide().fadeIn();
  });

/* 아코디언메뉴 */
  $(".ques-title").click(function(){
    $(this).siblings(".ques-title").removeClass("active");
    $(this).toggleClass("active");
    $(this).siblings(".ques-content").stop().slideUp();
    $(this).next().stop().slideToggle();
  });

  
});