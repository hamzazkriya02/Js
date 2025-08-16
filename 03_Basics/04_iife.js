// Immediately Invoked Function Expressions (IIFE)


(function chai(){
    // named iife
    console.log(`DB Connected`);
})();

(  (name) =>  {
    console.log(`DB Connected ${name}`);
    
})("Hamza");