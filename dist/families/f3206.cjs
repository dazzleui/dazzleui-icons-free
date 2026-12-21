const {createElement}=require("react");
const {LinearShapesSquareRing}=require("../icons/LinearShapesSquareRing.cjs");
const styles={linear:LinearShapesSquareRing};
function SquareRing({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareRing=SquareRing;
