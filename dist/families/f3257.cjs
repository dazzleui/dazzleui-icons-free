const {createElement}=require("react");
const {LinearTextFormattingCircleCheck}=require("../icons/LinearTextFormattingCircleCheck.cjs");
const styles={linear:LinearTextFormattingCircleCheck};
function CircleCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleCheck=CircleCheck;
