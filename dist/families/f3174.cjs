const {createElement}=require("react");
const {LinearShapesCircleThreeQuarters}=require("../icons/LinearShapesCircleThreeQuarters.cjs");
const styles={linear:LinearShapesCircleThreeQuarters};
function CircleThreeQuarters({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleThreeQuarters=CircleThreeQuarters;
