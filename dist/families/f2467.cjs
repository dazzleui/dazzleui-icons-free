const {createElement}=require("react");
const {LinearEditingGridPlus}=require("../icons/LinearEditingGridPlus.cjs");
const styles={linear:LinearEditingGridPlus};
function GridPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GridPlus=GridPlus;
