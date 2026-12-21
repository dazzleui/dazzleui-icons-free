const {createElement}=require("react");
const {LinearShapesSquareQuarters}=require("../icons/LinearShapesSquareQuarters.cjs");
const styles={linear:LinearShapesSquareQuarters};
function SquareQuarters({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareQuarters=SquareQuarters;
