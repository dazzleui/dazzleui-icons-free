const {createElement}=require("react");
const {LinearTextFormattingLeftToRightTextDirection}=require("../icons/LinearTextFormattingLeftToRightTextDirection.cjs");
const styles={linear:LinearTextFormattingLeftToRightTextDirection};
function LeftToRightTextDirection({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LeftToRightTextDirection=LeftToRightTextDirection;
