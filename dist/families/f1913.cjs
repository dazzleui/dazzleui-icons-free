const {createElement}=require("react");
const {LinearAutomotiveTruck}=require("../icons/LinearAutomotiveTruck.cjs");
const styles={linear:LinearAutomotiveTruck};
function Truck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Truck=Truck;
