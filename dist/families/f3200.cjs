const {createElement}=require("react");
const {LinearShapesRectangleWide}=require("../icons/LinearShapesRectangleWide.cjs");
const styles={linear:LinearShapesRectangleWide};
function RectangleWide({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RectangleWide=RectangleWide;
