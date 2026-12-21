const {createElement}=require("react");
const {LinearAlertSealQuestion}=require("../icons/LinearAlertSealQuestion.cjs");
const styles={linear:LinearAlertSealQuestion};
function SealQuestion({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SealQuestion=SealQuestion;
