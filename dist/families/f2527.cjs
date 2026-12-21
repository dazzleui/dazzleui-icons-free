const {createElement}=require("react");
const {LinearEditingTrashCheckAlt}=require("../icons/LinearEditingTrashCheckAlt.cjs");
const styles={linear:LinearEditingTrashCheckAlt};
function TrashCheckAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrashCheckAlt=TrashCheckAlt;
