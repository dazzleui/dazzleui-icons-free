const {createElement}=require("react");
const {LinearDevicesCamera}=require("../icons/LinearDevicesCamera.cjs");
const styles={linear:LinearDevicesCamera};
function Camera({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Camera=Camera;
