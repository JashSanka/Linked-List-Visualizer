import evaluateExpression  from "./evaluateExpression.js";
import executeBlock from "./executeBlock.js";
import buildLinkedList from "../../utils/buildLinkedList.js";
export function parseTraversal(code,values,cyclePosition){
    const lines=code.split("\n").filter(line=>line.trim()!=="");
    const pointers={};
    const steps=[];
    const nodes=buildLinkedList(values,cyclePosition);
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