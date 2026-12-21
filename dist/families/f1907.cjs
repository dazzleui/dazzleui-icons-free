const {createElement}=require("react");
const {LinearAutomotiveMotorcycle}=require("../icons/LinearAutomotiveMotorcycle.cjs");
const styles={linear:LinearAutomotiveMotorcycle};
function Motorcycle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Motorcycle=Motorcycle;
