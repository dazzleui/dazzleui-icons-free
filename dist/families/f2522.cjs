const {createElement}=require("react");
const {LinearEditingTrashAlt}=require("../icons/LinearEditingTrashAlt.cjs");
const styles={linear:LinearEditingTrashAlt};
function TrashAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TrashAlt=TrashAlt;
