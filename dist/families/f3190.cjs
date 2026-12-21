const {createElement}=require("react");
const {LinearShapesFigma}=require("../icons/LinearShapesFigma.cjs");
const styles={linear:LinearShapesFigma};
function Figma({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Figma=Figma;
