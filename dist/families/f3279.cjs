const {createElement}=require("react");
const {LinearTextFormattingIndent}=require("../icons/LinearTextFormattingIndent.cjs");
const styles={linear:LinearTextFormattingIndent};
function Indent({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Indent=Indent;
