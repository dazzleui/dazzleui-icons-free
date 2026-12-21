const {createElement}=require("react");
const {LinearDevicesLaptopExclamationAlt}=require("../icons/LinearDevicesLaptopExclamationAlt.cjs");
const styles={linear:LinearDevicesLaptopExclamationAlt};
function LaptopExclamationAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopExclamationAlt=LaptopExclamationAlt;
