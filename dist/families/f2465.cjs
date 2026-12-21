const {createElement}=require("react");
const {LinearEditingGridDividers}=require("../icons/LinearEditingGridDividers.cjs");
const styles={linear:LinearEditingGridDividers};
function GridDividers({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GridDividers=GridDividers;
