const {createElement}=require("react");
const {LinearDevicesUsbFlashDriveAlt1}=require("../icons/LinearDevicesUsbFlashDriveAlt1.cjs");
const styles={linear:LinearDevicesUsbFlashDriveAlt1};
function UsbFlashDriveAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UsbFlashDriveAlt1=UsbFlashDriveAlt1;
