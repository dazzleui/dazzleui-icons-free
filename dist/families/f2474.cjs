const {createElement}=require("react");
const {LinearEditingGripLines}=require("../icons/LinearEditingGripLines.cjs");
const styles={linear:LinearEditingGripLines};
function GripLines({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GripLines=GripLines;
