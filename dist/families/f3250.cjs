const {createElement}=require("react");
const {LinearTextFormattingBorderOuter}=require("../icons/LinearTextFormattingBorderOuter.cjs");
const styles={linear:LinearTextFormattingBorderOuter};
function BorderOuter({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BorderOuter=BorderOuter;
