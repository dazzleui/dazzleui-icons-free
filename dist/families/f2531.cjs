const {createElement}=require("react");
const {LinearEditingTrashListAlt}=require("../icons/LinearEditingTrashListAlt.cjs");
const styles={linear:LinearEditingTrashListAlt};
function TrashListAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrashListAlt=TrashListAlt;
