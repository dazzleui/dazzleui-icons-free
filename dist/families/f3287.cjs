const {createElement}=require("react");
const {LinearTextFormattingLineColumns}=require("../icons/LinearTextFormattingLineColumns.cjs");
const styles={linear:LinearTextFormattingLineColumns};
function LineColumns({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LineColumns=LineColumns;
