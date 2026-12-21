const {createElement}=require("react");
const {LinearEditingTrashList}=require("../icons/LinearEditingTrashList.cjs");
const styles={linear:LinearEditingTrashList};
function TrashList({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrashList=TrashList;
