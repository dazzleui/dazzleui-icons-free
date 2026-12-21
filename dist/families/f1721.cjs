const {createElement}=require("react");
const {LinearAlertCircleQuestion}=require("../icons/LinearAlertCircleQuestion.cjs");
const styles={linear:LinearAlertCircleQuestion};
function CircleQuestion({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleQuestion=CircleQuestion;
