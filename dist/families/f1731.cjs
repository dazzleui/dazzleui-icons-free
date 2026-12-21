const {createElement}=require("react");
const {LinearAlertQuestion}=require("../icons/LinearAlertQuestion.cjs");
const styles={linear:LinearAlertQuestion};
function Question({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Question=Question;
