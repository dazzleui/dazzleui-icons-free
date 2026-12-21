const {createElement}=require("react");
const {LinearEditingTrashClockAlt}=require("../icons/LinearEditingTrashClockAlt.cjs");
const styles={linear:LinearEditingTrashClockAlt};
function TrashClockAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrashClockAlt=TrashClockAlt;
