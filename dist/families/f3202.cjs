const {createElement}=require("react");
const {LinearShapesSeal}=require("../icons/LinearShapesSeal.cjs");
const styles={linear:LinearShapesSeal};
function Seal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Seal=Seal;
