const {createElement}=require("react");
const {LinearTextFormattingLeftIndent}=require("../icons/LinearTextFormattingLeftIndent.cjs");
const styles={linear:LinearTextFormattingLeftIndent};
function LeftIndent({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LeftIndent=LeftIndent;
