// THIS FUNCTION EXPLAIN ABOUT TWO WAY DATA BINDING
function getText(val){
    document.getElementById('head').innerHTML=val;
    console.log(val);
}
function addDigitOrSymbol(val){
   let str= document.getElementById('inp').value;
   str=str+val;
   let prevstr=str.substring(str.length-2,str.length-1);
//    console.log(prevstr)
   if((prevstr=='*' || prevstr=='+' || prevstr=='/' || prevstr=='-' || prevstr=='.'||prevstr=='%')&&(val=='*' || val=='+' || val=='/' || val=='-' || val=='.'||val=='%')){
    alert("Don't use two operator togather");
    document.getElementById('inp').value='';
   }else if(str[0]=='*'|| str[0]=='/' || str[0]=='%'){
    alert("This operator can't come in first");
    document.getElementById('inp').value='';
   }
   else{
    document.getElementById('inp').value=str;
   }  
}
function getResult(){
    let statement=document.getElementById('inp').value;
    try{
        let result=eval(statement);
        document.getElementById('inp').value=result
    }catch{
        alert("This is an invalid expression!! Try to use correct expression")
        document.getElementById('inp').value='';
    }    
}
function clearBox(){
    document.getElementById('inp').value='';
}
function undoBox(){
    let str=document.getElementById('inp').value;
    str=str.substring(0,str.length-1)
    document.getElementById('inp').value=str
}
