const {createElement}=require("react");
const {LinearDevicesLaptopRefresh}=require("../icons/LinearDevicesLaptopRefresh.cjs");
const styles={linear:LinearDevicesLaptopRefresh};
function LaptopRefresh({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopRefresh=LaptopRefresh;
