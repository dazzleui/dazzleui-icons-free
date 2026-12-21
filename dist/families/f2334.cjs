const {createElement}=require("react");
const {LinearDevicesLaptopSearchAlt}=require("../icons/LinearDevicesLaptopSearchAlt.cjs");
const styles={linear:LinearDevicesLaptopSearchAlt};
function LaptopSearchAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopSearchAlt=LaptopSearchAlt;
