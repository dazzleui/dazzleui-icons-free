const {createElement}=require("react");
const {LinearEditingTrashXmarkAlt}=require("../icons/LinearEditingTrashXmarkAlt.cjs");
const styles={linear:LinearEditingTrashXmarkAlt};
function TrashXmarkAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrashXmarkAlt=TrashXmarkAlt;
