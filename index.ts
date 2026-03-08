//question: writing a function to take a function as input and delay that function call about 1 second
function delayCall(fn: () => void){
    setTimeout(fn,1000);

}
delayCall(function() {
    console.log("hi there");

})