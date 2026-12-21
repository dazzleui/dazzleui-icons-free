const {createElement}=require("react");
const {LinearTextFormattingBorderTopLeft}=require("../icons/LinearTextFormattingBorderTopLeft.cjs");
const styles={linear:LinearTextFormattingBorderTopLeft};
function BorderTopLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BorderTopLeft=BorderTopLeft;
