const {createElement}=require("react");
const {LinearTextFormattingColumns3}=require("../icons/LinearTextFormattingColumns3.cjs");
const styles={linear:LinearTextFormattingColumns3};
function Columns3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Columns3=Columns3;
