const {createElement}=require("react");
const {LinearTextFormattingSubscript}=require("../icons/LinearTextFormattingSubscript.cjs");
const styles={linear:LinearTextFormattingSubscript};
function Subscript({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Subscript=Subscript;
