const {createElement}=require("react");
const {LinearDevicesLaptopLock}=require("../icons/LinearDevicesLaptopLock.cjs");
const styles={linear:LinearDevicesLaptopLock};
function LaptopLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopLock=LaptopLock;
