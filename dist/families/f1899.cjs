const {createElement}=require("react");
const {LinearAutomotiveCar}=require("../icons/LinearAutomotiveCar.cjs");
const styles={linear:LinearAutomotiveCar};
function Car({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Car=Car;
