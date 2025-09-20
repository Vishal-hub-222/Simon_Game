let gameSeq=[];
let userSeq=[];
let started=false;
let level=0;
let higherScore=0;
let btnColor=["red","purple","yellow","green"];
let h2=document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(started==false)
    {
        console.log("game started");
        started=true;
    }
        levelup();

});

function levelup(){
    userSeq=[];
    level++;
    h2.innerText=`level ${level}`;
    let i=Math.floor(Math.random()*4);
    let b=btnColor[i];
    let b1=document.querySelector(`.${b}`);
   btnFlash(b1);
   gameSeq.push(b);
   console.log(gameSeq);
};

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash")
    },300);

};

function btnPress(){
    console.log("button was press");
    let btn=this;
    btnFlash(btn);
    let color=this.getAttribute("id");
    userSeq.push(color);
    console.log(userSeq);
    checkAns(userSeq.length-1);
};

let btnAll=document.querySelectorAll(".btn");
for(btn of btnAll)
{
    btn.addEventListener("click",btnPress);
};

function checkAns(idx){
    if(userSeq[idx]==gameSeq[idx])
    {
        if(userSeq.length==gameSeq.length)
        {
            
            setTimeout(() => {
                levelup();
                
            }, 1000);
        }
        console.log("samenvlue");
    }
    else{
      if(higherScore<level)
      {
        h2.innerHTML=`congratulation you achieve higher score ${level} <br>press any key to start`;
        higherScore=level;
      }
      else{
        h2.innerHTML=`your score is ${level} <br>press any key to start `
      }
        let body=document.querySelector("body");
        body.style.background="red";
        setTimeout(function(){
            body.style.backgroundColor="white";
        },200);
        reset();
    }
};
function reset()
{
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}