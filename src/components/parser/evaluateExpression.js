export default function evaluateExpression(expression,pointers,nodes){
    expression=expression.trim();
    if(!isNaN(expression)){
        return Number(expression);
    }
    if(expression==="None"){
        return null;
    }
    if(expression==="head"){
        return 0;
    }
    const parts=expression.split(".");
    const pointerName=parts[0];
    if(!(pointerName in pointers)){
        return undefined;
    }
    let currentIndex=pointers[pointerName];
    for(let i=1;i<parts.length;i++){
        if(parts[i]=="next"){
            if(currentIndex==null){
                return null;
            }
            currentIndex=nodes[currentIndex].next;
        }
        else if(parts[i]=="data" || parts[i]=="val"){
            if(currentIndex==null){
                return null;
            }
            return nodes[currentIndex].value;
        }
        else{
            return undefined;
        }
    }
    console.log(
    expression,
    currentIndex
    );
    return currentIndex;
}