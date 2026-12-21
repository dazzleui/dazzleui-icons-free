const {createElement}=require("react");
const {LinearEditingTrashBlank}=require("../icons/LinearEditingTrashBlank.cjs");
const styles={linear:LinearEditingTrashBlank};
function TrashBlank({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrashBlank=TrashBlank;
