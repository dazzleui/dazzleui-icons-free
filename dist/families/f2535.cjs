const {createElement}=require("react");
const {LinearEditingTrashSlashAlt}=require("../icons/LinearEditingTrashSlashAlt.cjs");
const styles={linear:LinearEditingTrashSlashAlt};
function TrashSlashAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrashSlashAlt=TrashSlashAlt;
