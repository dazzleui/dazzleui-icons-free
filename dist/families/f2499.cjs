const {createElement}=require("react");
const {LinearEditingPenLine}=require("../icons/LinearEditingPenLine.cjs");
const styles={linear:LinearEditingPenLine};
function PenLine({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PenLine=PenLine;
