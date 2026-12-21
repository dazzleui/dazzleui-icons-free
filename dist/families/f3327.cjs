const {createElement}=require("react");
const {LinearTextFormattingTextHeight}=require("../icons/LinearTextFormattingTextHeight.cjs");
const styles={linear:LinearTextFormattingTextHeight};
function TextHeight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TextHeight=TextHeight;
