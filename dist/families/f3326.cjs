const {createElement}=require("react");
const {LinearTextFormattingTable}=require("../icons/LinearTextFormattingTable.cjs");
const styles={linear:LinearTextFormattingTable};
function Table({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Table=Table;
