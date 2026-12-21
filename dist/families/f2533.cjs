const {createElement}=require("react");
const {LinearEditingTrashPlusAlt}=require("../icons/LinearEditingTrashPlusAlt.cjs");
const styles={linear:LinearEditingTrashPlusAlt};
function TrashPlusAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrashPlusAlt=TrashPlusAlt;
