const {createElement}=require("react");
const {LinearShapesRhombus}=require("../icons/LinearShapesRhombus.cjs");
const styles={linear:LinearShapesRhombus};
function Rhombus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Rhombus=Rhombus;
