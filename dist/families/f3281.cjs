const {createElement}=require("react");
const {LinearTextFormattingKerning}=require("../icons/LinearTextFormattingKerning.cjs");
const styles={linear:LinearTextFormattingKerning};
function Kerning({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Kerning=Kerning;
