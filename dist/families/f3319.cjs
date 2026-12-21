const {createElement}=require("react");
const {LinearTextFormattingTableCellsLarge}=require("../icons/LinearTextFormattingTableCellsLarge.cjs");
const styles={linear:LinearTextFormattingTableCellsLarge};
function TableCellsLarge({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TableCellsLarge=TableCellsLarge;
