const {createElement}=require("react");
const {LinearDevicesLaptopRefreshAlt}=require("../icons/LinearDevicesLaptopRefreshAlt.cjs");
const styles={linear:LinearDevicesLaptopRefreshAlt};
function LaptopRefreshAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopRefreshAlt=LaptopRefreshAlt;
