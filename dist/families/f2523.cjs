const {createElement}=require("react");
const {LinearEditingTrashArrowUpAlt}=require("../icons/LinearEditingTrashArrowUpAlt.cjs");
const styles={linear:LinearEditingTrashArrowUpAlt};
function TrashArrowUpAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrashArrowUpAlt=TrashArrowUpAlt;
