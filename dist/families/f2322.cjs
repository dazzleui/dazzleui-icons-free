const {createElement}=require("react");
const {LinearDevicesLaptopArrowDown}=require("../icons/LinearDevicesLaptopArrowDown.cjs");
const styles={linear:LinearDevicesLaptopArrowDown};
function LaptopArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopArrowDown=LaptopArrowDown;
