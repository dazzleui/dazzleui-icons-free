const {createElement}=require("react");
const {LinearTextFormattingOverline}=require("../icons/LinearTextFormattingOverline.cjs");
const styles={linear:LinearTextFormattingOverline};
function Overline({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Overline=Overline;
