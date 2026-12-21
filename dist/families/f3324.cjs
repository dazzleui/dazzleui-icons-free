const {createElement}=require("react");
const {LinearTextFormattingTableList}=require("../icons/LinearTextFormattingTableList.cjs");
const styles={linear:LinearTextFormattingTableList};
function TableList({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TableList=TableList;
