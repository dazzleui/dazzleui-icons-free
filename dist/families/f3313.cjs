const {createElement}=require("react");
const {LinearTextFormattingSquareCheck}=require("../icons/LinearTextFormattingSquareCheck.cjs");
const styles={linear:LinearTextFormattingSquareCheck};
function SquareCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareCheck=SquareCheck;
