const {createElement}=require("react");
const {LinearShapesCircleHeart}=require("../icons/LinearShapesCircleHeart.cjs");
const styles={linear:LinearShapesCircleHeart};
function CircleHeart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleHeart=CircleHeart;
