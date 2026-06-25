import evaluateExpression from "./evaluateExpression.js";
import evaluateCondition from "./evaluateCondition.js";
import getBlockLines from "./getBlockLines.js";

export default function executeBlock(lines,pointers,nodes,steps,createSnapshot){
    let i=0;
    while(i<lines.length){
        const line=lines[i];
        if(line.trim().startsWith("return")){
            const expression=line.trim().slice(6).trim();
            const value=evaluateExpression(expression,pointers,nodes);
            return {
                return:true,
                value:value
            };
        }
        if(line.trim()==="break"){
            return {break:true};
        }
        if(line.trim().startsWith("while") && line.trim().endsWith(":")){
            const condition=line.trim().slice(6,-1).trim();
            const bodyLines=getBlockLines(lines,i);
            if(bodyLines.length===0){
                i++;
                continue;
            }
            let iterations=0;
            while(evaluateCondition(condition,pointers,nodes)){
                const result=executeBlock(bodyLines,pointers,nodes,steps,createSnapshot);
                iterations++;
                if(result?.break){
                    break;
                }
                if(result?.return){
                    return result;
                }
                if(iterations>1000){
                    break;
                }
            }
            i+=bodyLines.length+1;
            continue;

        }
        if(line.trim().startsWith("if") && line.trim().endsWith(":")){
            const condition=line.trim().slice(3,-1).trim();
            const bodyLines=getBlockLines(lines,i);
            let elseLines=[];
            let hasElse=false;
            const elseIndex=i + bodyLines.length+1;
            if(elseIndex<lines.length && lines[elseIndex].trim().startsWith("else") && lines[elseIndex].trim().endsWith(":")){
                hasElse=true;
                elseLines=getBlockLines(lines,elseIndex);
            }
            if(evaluateCondition(condition,pointers,nodes)){
                const result=executeBlock(bodyLines,pointers,nodes,steps,createSnapshot);
                if(result?.break){
                    return result;
                }
                if(result?.return){
                    return result
                }
            }
            else{
                const result=executeBlock(elseLines,pointers,nodes,steps,createSnapshot);
                if(result?.break){
                    return result;
                }
                if(result?.return){
                    return result;
                }

            }
            
            if(hasElse){
                i+=bodyLines.length+elseLines.length+2;
            }
            else{
                i+=bodyLines.length+1;
            }
            continue;
            
        }
        
       
        const parts=line.split("=");
        if(parts.length!==2){
            i++;
            continue;
        }
        const left=parts[0].trim();
        const right=parts[1].trim();
        if(left.endsWith(".next")){
            const pointerName=left.replace(".next","");
            if(pointerName in pointers){
                const sourceIndex=pointers[pointerName];
                const targetIndex=evaluateExpression(right,pointers,nodes);
                nodes[sourceIndex].next=targetIndex;
                steps.push(createSnapshot());
            }
            i++;
            continue;
        }
        const result=evaluateExpression(right,pointers,nodes);
        if(result!==undefined){
            pointers[left]=result;
            steps.push(createSnapshot());
            console.log(
            "snapshot",
            left,
            result,
            steps.length
            );
        }
                
        i++
    }
}