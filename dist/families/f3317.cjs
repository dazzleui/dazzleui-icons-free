const {createElement}=require("react");
const {LinearTextFormattingSuperscript}=require("../icons/LinearTextFormattingSuperscript.cjs");
const styles={linear:LinearTextFormattingSuperscript};
function Superscript({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Superscript=Superscript;
