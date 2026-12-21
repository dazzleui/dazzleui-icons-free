const {createElement}=require("react");
const {LinearShapesHeartHalf}=require("../icons/LinearShapesHeartHalf.cjs");
const styles={linear:LinearShapesHeartHalf};
function HeartHalf({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HeartHalf=HeartHalf;
