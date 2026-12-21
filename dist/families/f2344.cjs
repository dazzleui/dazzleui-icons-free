const {createElement}=require("react");
const {LinearDevicesMicrochip}=require("../icons/LinearDevicesMicrochip.cjs");
const styles={linear:LinearDevicesMicrochip};
function Microchip({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Microchip=Microchip;
