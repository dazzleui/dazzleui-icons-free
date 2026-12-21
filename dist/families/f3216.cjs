const {createElement}=require("react");
const {LinearShapesTriangle}=require("../icons/LinearShapesTriangle.cjs");
const styles={linear:LinearShapesTriangle};
function Triangle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Triangle=Triangle;
