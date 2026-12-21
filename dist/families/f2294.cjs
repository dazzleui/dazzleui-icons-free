const {createElement}=require("react");
const {LinearDevicesCameraAlt1}=require("../icons/LinearDevicesCameraAlt1.cjs");
const styles={linear:LinearDevicesCameraAlt1};
function CameraAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CameraAlt1=CameraAlt1;
