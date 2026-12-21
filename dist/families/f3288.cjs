const {createElement}=require("react");
const {LinearTextFormattingLineHeight}=require("../icons/LinearTextFormattingLineHeight.cjs");
const styles={linear:LinearTextFormattingLineHeight};
function LineHeight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LineHeight=LineHeight;
