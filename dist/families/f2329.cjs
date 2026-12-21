const {createElement}=require("react");
const {LinearDevicesLaptopExclamation}=require("../icons/LinearDevicesLaptopExclamation.cjs");
const styles={linear:LinearDevicesLaptopExclamation};
function LaptopExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopExclamation=LaptopExclamation;
