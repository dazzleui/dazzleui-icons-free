const {createElement}=require("react");
const {LinearShapesDazzle}=require("../icons/LinearShapesDazzle.cjs");
const styles={linear:LinearShapesDazzle};
function Dazzle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Dazzle=Dazzle;
