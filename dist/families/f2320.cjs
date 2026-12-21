const {createElement}=require("react");
const {LinearDevicesLaptopAlt}=require("../icons/LinearDevicesLaptopAlt.cjs");
const styles={linear:LinearDevicesLaptopAlt};
function LaptopAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopAlt=LaptopAlt;
