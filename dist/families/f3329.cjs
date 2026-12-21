const {createElement}=require("react");
const {LinearTextFormattingTextWidth}=require("../icons/LinearTextFormattingTextWidth.cjs");
const styles={linear:LinearTextFormattingTextWidth};
function TextWidth({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TextWidth=TextWidth;
