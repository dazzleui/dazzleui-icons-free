const {createElement}=require("react");
const {LinearShapesCrown}=require("../icons/LinearShapesCrown.cjs");
const styles={linear:LinearShapesCrown};
function Crown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Crown=Crown;
