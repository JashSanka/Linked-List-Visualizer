import evaluateExpression  from "./evaluateExpression.js";
import executeBlock from "./executeBlock.js";
export function parseTraversal(code,nodeCount){
    const lines=code.split("\n").filter(line=>line.trim()!=="");
    const pointers={};
    const steps=[];
    const nodes=[];
    for(let i=0;i<nodeCount;i++){
        nodes.push({
            id: i,
            value: i+1,
            next: i===nodeCount-1?null:i+1
        });
    }
    function createSnapshot(){
        const snapshotPointers=[];
        for(const name in pointers){
            snapshotPointers.push({
                name,
                position: pointers[name]
            });
        }
        return {
            pointers: snapshotPointers,
            nodes: structuredClone(nodes)
        };
    }
    
    executeBlock(lines,pointers,nodes,steps,createSnapshot);
    return steps;
}