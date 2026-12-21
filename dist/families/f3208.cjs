const {createElement}=require("react");
const {LinearShapesSquare}=require("../icons/LinearShapesSquare.cjs");
const styles={linear:LinearShapesSquare};
function Square({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Square=Square;
