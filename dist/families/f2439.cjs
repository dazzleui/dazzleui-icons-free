const {createElement}=require("react");
const {LinearEditingCircleHalfStroke}=require("../icons/LinearEditingCircleHalfStroke.cjs");
const styles={linear:LinearEditingCircleHalfStroke};
function CircleHalfStroke({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleHalfStroke=CircleHalfStroke;
