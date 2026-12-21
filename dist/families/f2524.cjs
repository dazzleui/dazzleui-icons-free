const {createElement}=require("react");
const {LinearEditingTrashArrowUp}=require("../icons/LinearEditingTrashArrowUp.cjs");
const styles={linear:LinearEditingTrashArrowUp};
function TrashArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrashArrowUp=TrashArrowUp;
