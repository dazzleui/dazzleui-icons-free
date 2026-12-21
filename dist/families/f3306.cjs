const {createElement}=require("react");
const {LinearTextFormattingRightIndent}=require("../icons/LinearTextFormattingRightIndent.cjs");
const styles={linear:LinearTextFormattingRightIndent};
function RightIndent({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RightIndent=RightIndent;
