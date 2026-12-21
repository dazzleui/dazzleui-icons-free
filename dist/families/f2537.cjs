const {createElement}=require("react");
const {LinearEditingTrashUndoAlt}=require("../icons/LinearEditingTrashUndoAlt.cjs");
const styles={linear:LinearEditingTrashUndoAlt};
function TrashUndoAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrashUndoAlt=TrashUndoAlt;
