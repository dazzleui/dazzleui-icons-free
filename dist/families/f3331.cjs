const {createElement}=require("react");
const {LinearTextFormattingUnderline}=require("../icons/LinearTextFormattingUnderline.cjs");
const styles={linear:LinearTextFormattingUnderline};
function Underline({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Underline=Underline;
