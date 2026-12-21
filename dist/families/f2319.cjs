const {createElement}=require("react");
const {LinearDevicesLaptopAlt2}=require("../icons/LinearDevicesLaptopAlt2.cjs");
const styles={linear:LinearDevicesLaptopAlt2};
function LaptopAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopAlt2=LaptopAlt2;
