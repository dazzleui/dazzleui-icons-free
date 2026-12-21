const {createElement}=require("react");
const {LinearDevicesHardDrive}=require("../icons/LinearDevicesHardDrive.cjs");
const styles={linear:LinearDevicesHardDrive};
function HardDrive({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HardDrive=HardDrive;
