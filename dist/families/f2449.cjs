const {createElement}=require("react");
const {LinearEditingDeleteRight}=require("../icons/LinearEditingDeleteRight.cjs");
const styles={linear:LinearEditingDeleteRight};
function DeleteRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DeleteRight=DeleteRight;
