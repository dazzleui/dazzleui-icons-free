const {createElement}=require("react");
const {LinearTextFormattingTableCells}=require("../icons/LinearTextFormattingTableCells.cjs");
const styles={linear:LinearTextFormattingTableCells};
function TableCells({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TableCells=TableCells;
