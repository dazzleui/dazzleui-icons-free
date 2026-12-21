const {createElement}=require("react");
const {LinearDevicesLaptopArrowUp}=require("../icons/LinearDevicesLaptopArrowUp.cjs");
const styles={linear:LinearDevicesLaptopArrowUp};
function LaptopArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopArrowUp=LaptopArrowUp;
