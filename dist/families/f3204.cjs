const {createElement}=require("react");
const {LinearShapesSquareDazzle}=require("../icons/LinearShapesSquareDazzle.cjs");
const styles={linear:LinearShapesSquareDazzle};
function SquareDazzle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareDazzle=SquareDazzle;
