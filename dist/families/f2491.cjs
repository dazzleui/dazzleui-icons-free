const {createElement}=require("react");
const {LinearEditingObjectsColumn}=require("../icons/LinearEditingObjectsColumn.cjs");
const styles={linear:LinearEditingObjectsColumn};
function ObjectsColumn({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ObjectsColumn=ObjectsColumn;
