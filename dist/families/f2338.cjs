const {createElement}=require("react");
const {LinearDevicesLaptopSignalAlt}=require("../icons/LinearDevicesLaptopSignalAlt.cjs");
const styles={linear:LinearDevicesLaptopSignalAlt};
function LaptopSignalAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopSignalAlt=LaptopSignalAlt;
