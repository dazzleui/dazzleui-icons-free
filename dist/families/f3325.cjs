const {createElement}=require("react");
const {LinearTextFormattingTableRows}=require("../icons/LinearTextFormattingTableRows.cjs");
const styles={linear:LinearTextFormattingTableRows};
function TableRows({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TableRows=TableRows;
