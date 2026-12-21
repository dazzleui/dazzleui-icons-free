const {createElement}=require("react");
const {LinearShapesDiceFive}=require("../icons/LinearShapesDiceFive.cjs");
const styles={linear:LinearShapesDiceFive};
function DiceFive({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DiceFive=DiceFive;
