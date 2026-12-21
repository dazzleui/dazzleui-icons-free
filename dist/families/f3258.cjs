const {createElement}=require("react");
const {LinearTextFormattingColumns2}=require("../icons/LinearTextFormattingColumns2.cjs");
const styles={linear:LinearTextFormattingColumns2};
function Columns2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Columns2=Columns2;
