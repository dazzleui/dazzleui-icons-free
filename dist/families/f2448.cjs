const {createElement}=require("react");
const {LinearEditingDeleteLeft}=require("../icons/LinearEditingDeleteLeft.cjs");
const styles={linear:LinearEditingDeleteLeft};
function DeleteLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DeleteLeft=DeleteLeft;
