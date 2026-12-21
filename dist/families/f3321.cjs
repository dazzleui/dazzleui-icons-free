const {createElement}=require("react");
const {LinearTextFormattingTableColumns}=require("../icons/LinearTextFormattingTableColumns.cjs");
const styles={linear:LinearTextFormattingTableColumns};
function TableColumns({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TableColumns=TableColumns;
