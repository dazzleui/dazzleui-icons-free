const {createElement}=require("react");
const {LinearEditingTrashXmark}=require("../icons/LinearEditingTrashXmark.cjs");
const styles={linear:LinearEditingTrashXmark};
function TrashXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrashXmark=TrashXmark;
