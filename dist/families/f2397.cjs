const {createElement}=require("react");
const {LinearDevicesUsbFlashDrive}=require("../icons/LinearDevicesUsbFlashDrive.cjs");
const styles={linear:LinearDevicesUsbFlashDrive};
function UsbFlashDrive({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UsbFlashDrive=UsbFlashDrive;
