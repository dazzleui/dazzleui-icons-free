const {createElement}=require("react");
const {LinearDevicesPowerBank}=require("../icons/LinearDevicesPowerBank.cjs");
const styles={linear:LinearDevicesPowerBank};
function PowerBank({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PowerBank=PowerBank;
