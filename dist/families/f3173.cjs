const {createElement}=require("react");
const {LinearShapesCircleQuarters}=require("../icons/LinearShapesCircleQuarters.cjs");
const styles={linear:LinearShapesCircleQuarters};
function CircleQuarters({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleQuarters=CircleQuarters;
