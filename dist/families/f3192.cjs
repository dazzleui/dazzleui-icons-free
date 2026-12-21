const {createElement}=require("react");
const {LinearShapesHeartHalfStroke}=require("../icons/LinearShapesHeartHalfStroke.cjs");
const styles={linear:LinearShapesHeartHalfStroke};
function HeartHalfStroke({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HeartHalfStroke=HeartHalfStroke;
