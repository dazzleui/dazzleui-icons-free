const {createElement}=require("react");
const {LinearShapesStarHalfStroke}=require("../icons/LinearShapesStarHalfStroke.cjs");
const styles={linear:LinearShapesStarHalfStroke};
function StarHalfStroke({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.StarHalfStroke=StarHalfStroke;
