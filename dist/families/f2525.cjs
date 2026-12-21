const {createElement}=require("react");
const {LinearEditingTrashBlankAlt}=require("../icons/LinearEditingTrashBlankAlt.cjs");
const styles={linear:LinearEditingTrashBlankAlt};
function TrashBlankAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrashBlankAlt=TrashBlankAlt;
