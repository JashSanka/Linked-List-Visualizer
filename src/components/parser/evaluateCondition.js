import evaluateExpression from "./evaluateExpression.js";
export default function evaluateCondition(condition,pointers,nodes){
    condition=condition.trim();
    const conditions=condition.split(" and ");
    if(condition.includes("==")){
        const [left,right]=condition.split("==");
        return (evaluateExpression(left.trim(),pointers,nodes)=== evaluateExpression(right.trim(),pointers,nodes));
    }
    if(condition.includes("!=")){
        const [left,right]=condition.split("!=");
        return (evaluateExpression(left.trim(),pointers,nodes)!== evaluateExpression(right.trim(),pointers,nodes));
    }

    for(const part of conditions){
        const result=evaluateExpression(part.trim(),pointers,nodes);
        if(result===null || result===undefined){
            return false;
        }
    }
    return true;
}
