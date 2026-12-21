const {createElement}=require("react");
const {LinearDevicesLaptopLockAlt}=require("../icons/LinearDevicesLaptopLockAlt.cjs");
const styles={linear:LinearDevicesLaptopLockAlt};
function LaptopLockAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopLockAlt=LaptopLockAlt;
