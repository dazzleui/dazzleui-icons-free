const {createElement}=require("react");
const {LinearShapesCircleHalf}=require("../icons/LinearShapesCircleHalf.cjs");
const styles={linear:LinearShapesCircleHalf};
function CircleHalf({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleHalf=CircleHalf;
